/**
 * Aesthetic Profile Inference Service
 *
 * Converts a set of quiz responses into a structured AestheticProfile by:
 *   1. Accumulating raw tag weights from every selected option.
 *   2. Normalising tag scores to [0, 1].
 *   3. Deriving per-dimension scores from the tag vote distribution.
 *   4. Generating human-readable summaries and AI prompt strings.
 *
 * This module is intentionally free of side effects — it is a pure data
 * transformation pipeline. Hooks are left in comments wherever an ML model
 * could be plugged in to replace or augment the heuristic logic.
 */

import type { LoadedQuestion } from "@/lib/questionBank/types";
import type {
  AestheticProfile,
  DimensionScore,
  QuizResponseInput,
} from "@/lib/aesthetic/types";
import {
  DIMENSION_DEFINITIONS,
  TAG_TO_DIMENSION,
  getDimensionDefinition,
} from "@/lib/aesthetic/tagDimensions";

// ---------------------------------------------------------------------------
// Constants
// ---------------------------------------------------------------------------

/** Current schema version — bump whenever the profile shape changes. */
const PROFILE_VERSION = 1;

/** Number of top tags to surface in AestheticProfile.topTags. */
const TOP_TAG_COUNT = 8;

/**
 * Minimum normalised tag score required for a tag to appear in the
 * positive prompt. Prevents near-zero tags from adding noise.
 */
const POSITIVE_PROMPT_THRESHOLD = 0.3;

/**
 * Maximum normalised tag score below which a tag is considered "avoided"
 * and may appear in the negative prompt.
 */
const NEGATIVE_PROMPT_THRESHOLD = 0.15;

// ---------------------------------------------------------------------------
// Step 1: Accumulate raw tag weights
// ---------------------------------------------------------------------------

/**
 * Tallies one vote for every tag in each quiz response.
 *
 * Each selected option contributes its tags with equal weight (1 point each).
 * A more sophisticated model could weight tags by question importance, recency,
 * or by the number of options that were considered before selection.
 *
 * [ML HOOK] Replace or augment this function with a learned weighting model
 * that assigns non-uniform weights per tag based on e.g. training data showing
 * which tags are most predictive of user satisfaction with generated images.
 */
function accumulateTagWeights(
  responses: QuizResponseInput[]
): Record<string, number> {
  const raw: Record<string, number> = {};

  for (const response of responses) {
    for (const tag of response.selectedTags) {
      raw[tag] = (raw[tag] ?? 0) + 1;
    }
  }

  return raw;
}

// ---------------------------------------------------------------------------
// Step 2: Normalise tag scores
// ---------------------------------------------------------------------------

/**
 * Normalises raw tag counts to a [0, 1] scale using min-max normalisation
 * across the observed tag set.
 *
 * If all tags have the same count (edge case: single response with all equal
 * tags), every tag gets a score of 0.5 to avoid a divide-by-zero.
 *
 * [ML HOOK] A future version could use a softmax over tag logits produced by
 * a small neural network, enabling calibrated probability-like scores.
 */
function normaliseTagScores(
  raw: Record<string, number>
): Record<string, number> {
  const values = Object.values(raw);
  if (values.length === 0) return {};

  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min;

  const normalised: Record<string, number> = {};
  for (const [tag, count] of Object.entries(raw)) {
    normalised[tag] = range === 0 ? 0.5 : (count - min) / range;
  }
  return normalised;
}

// ---------------------------------------------------------------------------
// Step 3: Derive dimension scores
// ---------------------------------------------------------------------------

/**
 * Computes a single 0–1 score for each aesthetic dimension based on the
 * normalised tag scores.
 *
 * For a given dimension the algorithm:
 *   a. Sums the normalised scores of all "high" tags observed in the data.
 *   b. Sums the normalised scores of all "low" tags.
 *   c. Computes the score as highSum / (highSum + lowSum).
 *      (Clamps to 0.5 when neither pole has any observed tags.)
 *
 * [ML HOOK] The dimension scoring function could be replaced with a regression
 * head trained on labelled pairs of (tag distribution → dimension score),
 * enabling nuanced, non-linear mappings learned from real user data.
 */
function inferDimensionScores(
  tagScores: Record<string, number>
): Record<string, DimensionScore> {
  const dimensions: Record<string, DimensionScore> = {};

  for (const def of DIMENSION_DEFINITIONS) {
    let highSum = 0;
    let lowSum = 0;

    for (const tag of def.highTags) {
      if (tagScores[tag] !== undefined) {
        highSum += tagScores[tag];
      }
    }
    for (const tag of def.lowTags) {
      if (tagScores[tag] !== undefined) {
        lowSum += tagScores[tag];
      }
    }

    const total = highSum + lowSum;
    const score = total === 0 ? 0.5 : highSum / total;

    dimensions[def.dimension] = {
      dimension: def.dimension,
      score,
      label: def.highLabel,
      oppositLabel: def.lowLabel,
    };
  }

  return dimensions;
}

// ---------------------------------------------------------------------------
// Step 4: Select top tags
// ---------------------------------------------------------------------------

/**
 * Returns the top N tags sorted by their normalised score, descending.
 */
function selectTopTags(
  tagScores: Record<string, number>,
  n: number
): string[] {
  return Object.entries(tagScores)
    .sort(([, a], [, b]) => b - a)
    .slice(0, n)
    .map(([tag]) => tag);
}

// ---------------------------------------------------------------------------
// Step 5: Generate human-readable summary
// ---------------------------------------------------------------------------

/**
 * Produces a short natural-language paragraph describing the user's aesthetic
 * preferences, suitable for display in a UI or use as context for LLM calls.
 *
 * [ML HOOK] This function could call an LLM (e.g. GPT-4o) with the dimension
 * scores and top tags as structured context to generate richer, more varied
 * summaries tailored to the specific combination of aesthetic qualities.
 */
function generateSummary(
  topTags: string[],
  dimensions: Record<string, DimensionScore>
): string {
  // Collect the high-scoring dimension labels (score > 0.6)
  const highDimensions = Object.values(dimensions)
    .filter((d) => d.score > 0.6)
    .map((d) => d.label);

  // Collect the low-scoring dimension labels (score < 0.4) as "avoid" cues
  const lowDimensions = Object.values(dimensions)
    .filter((d) => d.score < 0.4)
    .map((d) => d.oppositLabel);

  const topTagList = topTags.slice(0, 5).join(", ").replace(/_/g, " ");

  let summary = `This user has a distinctive aesthetic that favours ${topTagList || "a balanced visual style"}.`;

  if (highDimensions.length > 0) {
    summary += ` The imagery should feel ${highDimensions.join(", ").toLowerCase()}.`;
  }

  if (lowDimensions.length > 0) {
    summary += ` Avoid aesthetics that read as ${lowDimensions.join(", ").toLowerCase()}.`;
  }

  return summary;
}

// ---------------------------------------------------------------------------
// Step 6: Build positive prompt string
// ---------------------------------------------------------------------------

/**
 * Constructs a comma-separated list of aesthetic descriptors for the positive
 * generation prompt. Tags and dimension labels above the threshold are included.
 *
 * The order is: top individual tags → high-scoring dimension labels.
 *
 * [ML HOOK] A fine-tuned text model could rewrite this token list into a
 * fluent, model-specific prompt (e.g. SDXL vs. Midjourney have different
 * optimal prompt styles).
 */
function buildPositivePrompt(
  tagScores: Record<string, number>,
  dimensions: Record<string, DimensionScore>
): string {
  // Tags that scored above threshold
  const positiveTags = Object.entries(tagScores)
    .filter(([, score]) => score >= POSITIVE_PROMPT_THRESHOLD)
    .sort(([, a], [, b]) => b - a)
    .map(([tag]) => tag.replace(/_/g, " "));

  // Dimension labels for strongly high-scoring dimensions
  const dimensionDescriptors = Object.values(dimensions)
    .filter((d) => d.score > 0.65)
    .sort((a, b) => b.score - a.score)
    .map((d) => d.label.toLowerCase());

  const parts = [...positiveTags, ...dimensionDescriptors];

  // Deduplicate while preserving order
  const seen = new Set<string>();
  const unique = parts.filter((p) => {
    if (seen.has(p)) return false;
    seen.add(p);
    return true;
  });

  return unique.join(", ");
}

// ---------------------------------------------------------------------------
// Step 7: Build negative prompt string
// ---------------------------------------------------------------------------

/**
 * Constructs a comma-separated list of descriptors to suppress in generation.
 * Tags that scored very low (< threshold) and strongly low-scoring dimension
 * labels are included.
 *
 * [ML HOOK] Same as above — a model fine-tuned on image generation feedback
 * could learn which negative tokens actually reduce unwanted artefacts for a
 * given provider (e.g. Stable Diffusion vs. DALL-E).
 */
function buildNegativePrompt(
  tagScores: Record<string, number>,
  dimensions: Record<string, DimensionScore>
): string {
  // Tags that scored below the negative threshold
  const negativeTags = Object.entries(tagScores)
    .filter(([, score]) => score <= NEGATIVE_PROMPT_THRESHOLD)
    .map(([tag]) => tag.replace(/_/g, " "));

  // Low-pole labels for strongly low-scoring dimensions
  const dimensionDescriptors = Object.values(dimensions)
    .filter((d) => d.score < 0.35)
    .sort((a, b) => a.score - b.score)
    .map((d) => d.oppositLabel.toLowerCase());

  // Also include opposite labels from tag dimensions not covered above
  const extraOpposites: string[] = [];
  for (const [tag] of Object.entries(tagScores).filter(
    ([, s]) => s <= NEGATIVE_PROMPT_THRESHOLD
  )) {
    const mapping = TAG_TO_DIMENSION[tag];
    if (!mapping) continue;
    const def = getDimensionDefinition(mapping.dimension);
    if (!def) continue;
    // If user avoids this tag (low score), also add its dimension's opposing tags
    const oppositeLabel =
      mapping.direction === "low" ? def.highLabel : def.lowLabel;
    extraOpposites.push(oppositeLabel.toLowerCase());
  }

  const parts = [...negativeTags, ...dimensionDescriptors, ...extraOpposites];
  const seen = new Set<string>();
  const unique = parts.filter((p) => {
    if (seen.has(p)) return false;
    seen.add(p);
    return true;
  });

  return unique.join(", ");
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

export interface InferProfileOptions {
  userId: string;
  responses: QuizResponseInput[];
  /**
   * The full set of loaded questions from the question bank.
   * Passed for context — currently used to enrich rawContext.responseSummary.
   * An ML model could use the full question text and option metadata here.
   */
  questions: LoadedQuestion[];
}

/**
 * Infers a complete AestheticProfile from a user's quiz responses.
 *
 * This is the main entry point for the profile inference pipeline. All steps
 * are pure functions, making the pipeline easy to test and extend.
 *
 * Ordering of steps:
 *   1. Accumulate raw tag weights from responses.
 *   2. Normalise scores to [0, 1].
 *   3. Derive per-dimension scores.
 *   4. Select top tags.
 *   5. Generate natural-language summary.
 *   6. Build positive and negative prompt strings.
 *   7. Assemble the AestheticProfile object.
 */
export function inferProfile({
  userId,
  responses,
  questions,
}: InferProfileOptions): AestheticProfile {
  // --- Step 1: Raw tag accumulation ---
  const rawTagWeights = accumulateTagWeights(responses);

  // --- Step 2: Normalisation ---
  const tagScores = normaliseTagScores(rawTagWeights);

  // --- Step 3: Dimension scoring ---
  const dimensions = inferDimensionScores(tagScores);

  // --- Step 4: Top tags ---
  const topTags = selectTopTags(tagScores, TOP_TAG_COUNT);

  // --- Step 5: Summary ---
  const summary = generateSummary(topTags, dimensions);

  // --- Step 6: Prompts ---
  const positivePrompt = buildPositivePrompt(tagScores, dimensions);
  const negativePrompt = buildNegativePrompt(tagScores, dimensions);

  // --- Step 7: Assemble response summary for rawContext ---
  // Build a lookup so we can resolve tag lists from question metadata
  const questionMap = new Map(questions.map((q) => [q.metadata.id, q]));

  const responseSummary = responses.map((r) => {
    const question = questionMap.get(r.questionId);
    const option = question?.metadata.options.find(
      (o) => o.id === r.selectedOptionId
    );
    return {
      questionId: r.questionId,
      selectedOptionId: r.selectedOptionId,
      tags: option?.tags ?? r.selectedTags,
    };
  });

  return {
    userId,
    version: PROFILE_VERSION,
    topTags,
    tagScores,
    dimensions,
    summary,
    positivePrompt,
    negativePrompt,
    rawContext: {
      totalResponses: responses.length,
      responseSummary,
    },
  };
}
