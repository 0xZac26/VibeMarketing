/**
 * Prompt Composer Service
 *
 * Takes a user's raw intent (what they want to create) and their AestheticProfile
 * (how they want it to look) and blends them into a structured generation prompt.
 *
 * The composition follows a deliberate ordering that most image/video generation
 * models respond well to:
 *
 *   [subject / task]  →  [style descriptors]  →  [lighting]  →  [mood / atmosphere]
 *   →  [technical descriptors]
 *
 * The user's subject is always kept intact at the front so the model treats it
 * as the primary semantic anchor. Aesthetic modifiers follow as qualifiers.
 */

import type { AestheticProfile, DimensionScore } from "@/lib/aesthetic/types";
import type { GenerationInput, GenerationOutput } from "@/lib/generation/types";

// ---------------------------------------------------------------------------
// Internal helpers
// ---------------------------------------------------------------------------

/**
 * Step 1 — Extract subject / task from the user prompt.
 *
 * We preserve the user's exact wording. Future versions could run the text
 * through an intent-extraction model to separate "subject" from any style
 * instructions the user may have already included, but for now we treat the
 * entire input as the subject.
 */
function extractSubject(userPrompt: string): string {
  // Trim and normalise whitespace
  return userPrompt.trim().replace(/\s+/g, " ");
}

// ---------------------------------------------------------------------------

/**
 * Step 2 — Derive style descriptors from top aesthetic tags.
 *
 * Top tags (already sorted by score) are converted to readable descriptors.
 * We cap at 6 to avoid over-constraining the model.
 */
function deriveStyleDescriptors(topTags: string[]): string[] {
  return topTags
    .slice(0, 6)
    .map((tag) => tag.replace(/_/g, " "));
}

// ---------------------------------------------------------------------------

/**
 * Step 3 — Derive a lighting descriptor from the "lighting" dimension score.
 *
 * The dimension score is a continuous 0–1 value; we bucket it into three
 * regions for readability.
 */
function deriveLightingDescriptor(
  dimensions: Record<string, DimensionScore>
): string | null {
  const lighting = dimensions["lighting"];
  if (!lighting) return null;

  if (lighting.score >= 0.65) {
    return "dramatic lighting, high contrast";
  } else if (lighting.score <= 0.35) {
    return "soft diffused lighting, low contrast";
  }
  // Mid-range — let the style descriptors carry the context
  return "natural lighting";
}

// ---------------------------------------------------------------------------

/**
 * Step 4 — Derive mood / atmosphere descriptors.
 *
 * We scan several dimensions that strongly influence perceived mood and pick
 * the most expressive labels.
 */
function deriveMoodDescriptors(
  dimensions: Record<string, DimensionScore>
): string[] {
  const moods: string[] = [];

  const cinematic = dimensions["cinematic"];
  if (cinematic) {
    if (cinematic.score >= 0.65) moods.push("cinematic, moody atmosphere");
    else if (cinematic.score <= 0.35) moods.push("clean commercial feel");
  }

  const warmth = dimensions["warmth"];
  if (warmth) {
    if (warmth.score >= 0.65) moods.push("warm golden tones");
    else if (warmth.score <= 0.35) moods.push("cool blue tones");
  }

  const formality = dimensions["formality"];
  if (formality) {
    if (formality.score >= 0.65) moods.push("polished, refined");
    else if (formality.score <= 0.35) moods.push("candid, natural");
  }

  return moods;
}

// ---------------------------------------------------------------------------

/**
 * Step 5 — Derive technical / finishing descriptors.
 *
 * These are lower-level photography or rendering cues that models use for
 * fine-grained stylisation.
 */
function deriveTechnicalDescriptors(
  dimensions: Record<string, DimensionScore>
): string[] {
  const technical: string[] = [];

  const grain = dimensions["grain"];
  if (grain) {
    if (grain.score >= 0.65) technical.push("film grain, analog texture");
    else if (grain.score <= 0.35) technical.push("clean digital render");
  }

  const saturation = dimensions["saturation"];
  if (saturation) {
    if (saturation.score >= 0.65) technical.push("vivid saturated colors");
    else if (saturation.score <= 0.35) technical.push("muted desaturated palette");
  }

  const minimalism = dimensions["minimalism"];
  if (minimalism) {
    if (minimalism.score >= 0.65) technical.push("minimal composition, negative space");
    else if (minimalism.score <= 0.35) technical.push("rich detailed composition");
  }

  const realism = dimensions["realism"];
  if (realism) {
    if (realism.score >= 0.65) technical.push("photorealistic, documentary style");
    else if (realism.score <= 0.35) technical.push("stylized, illustrated aesthetic");
  }

  return technical;
}

// ---------------------------------------------------------------------------

/**
 * Step 6 — Assemble the final prompt string.
 *
 * Format: "[subject], [style], [lighting], [mood], [technical]"
 *
 * Each section is only included if it produced at least one non-empty token.
 * Sections are joined with ", " to produce a natural, comma-separated prompt
 * that most generative models parse well.
 */
function assemblePrompt(
  subject: string,
  styleDescriptors: string[],
  lightingDescriptor: string | null,
  moodDescriptors: string[],
  technicalDescriptors: string[]
): string {
  const sections: string[] = [subject];

  if (styleDescriptors.length > 0) {
    sections.push(styleDescriptors.join(", "));
  }

  if (lightingDescriptor) {
    sections.push(lightingDescriptor);
  }

  if (moodDescriptors.length > 0) {
    sections.push(moodDescriptors.join(", "));
  }

  if (technicalDescriptors.length > 0) {
    sections.push(technicalDescriptors.join(", "));
  }

  return sections.join(", ");
}

// ---------------------------------------------------------------------------

/**
 * Step 7 — Generate a human-readable style summary (1-2 sentences).
 *
 * This is surfaced in the UI so the user can see how their aesthetic profile
 * influenced the generation. It is NOT part of the model prompt.
 */
function generateStyleSummary(
  profile: AestheticProfile,
  mode: GenerationInput["mode"]
): string {
  const topTagWords = profile.topTags
    .slice(0, 4)
    .map((t) => t.replace(/_/g, " "))
    .join(", ");

  const modeLabel =
    mode === "image"
      ? "image"
      : mode === "video"
      ? "video"
      : mode === "concept"
      ? "concept"
      : "prompt";

  const dimensionHighlights = Object.values(profile.dimensions)
    .filter((d) => d.score > 0.65 || d.score < 0.35)
    .sort((a, b) => Math.abs(b.score - 0.5) - Math.abs(a.score - 0.5))
    .slice(0, 2)
    .map((d) => (d.score > 0.65 ? d.label : d.oppositLabel).toLowerCase());

  let summary = `Your aesthetic profile has been blended into this ${modeLabel} prompt, emphasising ${topTagWords || "your unique visual style"}.`;

  if (dimensionHighlights.length > 0) {
    summary += ` The result should feel ${dimensionHighlights.join(" and ")}.`;
  }

  return summary;
}

// ---------------------------------------------------------------------------
// Public API
// ---------------------------------------------------------------------------

/**
 * Composes a complete GenerationOutput from a user's intent and aesthetic profile.
 *
 * @param input - The user's prompt, their AestheticProfile, the desired mode,
 *                and any provider-specific parameters.
 * @returns      A GenerationOutput with a final prompt, negative prompt,
 *               human summary, and structured JSON context.
 */
export function composePrompt(input: GenerationInput): GenerationOutput {
  const { userPrompt, aestheticProfile, mode, parameters } = input;

  // --- Step 1: Extract subject ---
  const subject = extractSubject(userPrompt);

  // --- Step 2: Style descriptors from top aesthetic tags ---
  const styleDescriptors = deriveStyleDescriptors(aestheticProfile.topTags);

  // --- Step 3: Lighting ---
  const lightingDescriptor = deriveLightingDescriptor(aestheticProfile.dimensions);

  // --- Step 4: Mood / atmosphere ---
  const moodDescriptors = deriveMoodDescriptors(aestheticProfile.dimensions);

  // --- Step 5: Technical descriptors ---
  const technicalDescriptors = deriveTechnicalDescriptors(aestheticProfile.dimensions);

  // --- Step 6: Assemble final prompt ---
  const finalPrompt = assemblePrompt(
    subject,
    styleDescriptors,
    lightingDescriptor,
    moodDescriptors,
    technicalDescriptors
  );

  // --- Negative prompt: taken directly from profile (computed in inferProfile) ---
  const negativePrompt = aestheticProfile.negativePrompt;

  // --- Step 7: Style summary for the UI ---
  const styleSummary = generateStyleSummary(aestheticProfile, mode);

  // --- Structured JSON context for downstream consumers / logging ---
  const aestheticKeywords = [
    ...styleDescriptors,
    ...(lightingDescriptor ? [lightingDescriptor] : []),
    ...moodDescriptors,
    ...technicalDescriptors,
  ];

  return {
    finalPrompt,
    negativePrompt,
    styleSummary,
    jsonContext: {
      userIntent: subject,
      mode,
      aestheticKeywords,
      profileVersion: aestheticProfile.version,
      ...(parameters ? { parameters } : {}),
    },
  };
}
