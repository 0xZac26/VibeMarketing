/**
 * Tag-to-Dimension Mapping
 *
 * Maps every known aesthetic tag to its parent dimension and whether the tag
 * pushes the dimension score towards the LOW end (0) or HIGH end (1).
 *
 * Dimension scores are normalised to [0, 1] where:
 *   0 = the "low" pole  (e.g. soft lighting, desaturated palette)
 *   1 = the "high" pole (e.g. hard flash, vivid colour)
 *
 * This data is used by `inferProfile.ts` to convert raw tag vote tallies into
 * per-dimension scores that drive the aesthetic profile and prompt generation.
 */

// ---------------------------------------------------------------------------
// Dimension definition
// ---------------------------------------------------------------------------

export interface DimensionDefinition {
  /** The machine-readable dimension key (matches DimensionScore.dimension) */
  dimension: string;
  /** Human-readable label for the low end (score → 0) */
  lowLabel: string;
  /** Human-readable label for the high end (score → 1) */
  highLabel: string;
  /** Tags that push the score towards 0 */
  lowTags: string[];
  /** Tags that push the score towards 1 */
  highTags: string[];
}

export const DIMENSION_DEFINITIONS: DimensionDefinition[] = [
  // --------------------------------------------------------------------------
  // 1. Lighting — how the scene is lit
  // --------------------------------------------------------------------------
  {
    dimension: "lighting",
    lowLabel: "Soft & Natural",
    highLabel: "Hard & Flash",
    lowTags: ["soft_light", "diffused", "low_contrast", "natural_light"],
    highTags: ["hard_flash", "high_contrast", "harsh_light", "dramatic_light"],
  },

  // --------------------------------------------------------------------------
  // 2. Saturation — colour intensity
  // --------------------------------------------------------------------------
  {
    dimension: "saturation",
    lowLabel: "Muted & Faded",
    highLabel: "Vivid & Bold",
    lowTags: ["desaturated", "muted", "neutral_tones", "faded"],
    highTags: ["vivid", "saturated", "bold_color", "high_saturation"],
  },

  // --------------------------------------------------------------------------
  // 3. Warmth — colour temperature
  // --------------------------------------------------------------------------
  {
    dimension: "warmth",
    lowLabel: "Cool & Blue",
    highLabel: "Warm & Golden",
    lowTags: ["cool", "cold_tones", "blue_tones", "desaturated"],
    highTags: ["warm", "golden", "amber", "warm_tones"],
  },

  // --------------------------------------------------------------------------
  // 4. Realism — how true-to-life vs. stylised the imagery is
  // --------------------------------------------------------------------------
  {
    dimension: "realism",
    lowLabel: "Stylised & Illustrated",
    highLabel: "Photorealistic & Raw",
    lowTags: ["stylized", "illustrated", "painterly", "abstract"],
    highTags: ["photorealistic", "documentary", "raw", "candid"],
  },

  // --------------------------------------------------------------------------
  // 5. Minimalism — visual density
  // --------------------------------------------------------------------------
  {
    dimension: "minimalism",
    lowLabel: "Rich & Maximalist",
    highLabel: "Minimal & Clean",
    lowTags: ["rich", "maximalist", "busy", "textured", "ornate"],
    highTags: ["minimal", "clean", "sparse", "negative_space", "simple"],
  },

  // --------------------------------------------------------------------------
  // 6. Cinematic — narrative / editorial quality
  // --------------------------------------------------------------------------
  {
    dimension: "cinematic",
    lowLabel: "Commercial & Studio",
    highLabel: "Cinematic & Editorial",
    lowTags: ["commercial", "product", "studio", "clean"],
    highTags: ["cinematic", "film", "editorial", "moody", "narrative"],
  },

  // --------------------------------------------------------------------------
  // 7. Grain — analog texture vs. digital smoothness
  // --------------------------------------------------------------------------
  {
    dimension: "grain",
    lowLabel: "Clean & Digital",
    highLabel: "Grainy & Analog",
    lowTags: ["clean", "digital", "smooth"],
    highTags: ["grainy", "film_grain", "texture", "analog"],
  },

  // --------------------------------------------------------------------------
  // 8. Formality — polished/luxury vs. casual/candid
  // --------------------------------------------------------------------------
  {
    dimension: "formality",
    lowLabel: "Casual & Candid",
    highLabel: "Formal & Polished",
    lowTags: ["casual", "candid", "street", "natural"],
    highTags: ["formal", "polished", "luxury", "refined"],
  },
];

// ---------------------------------------------------------------------------
// Flat tag → dimension map (the primary lookup used by inferProfile)
// ---------------------------------------------------------------------------

/**
 * Flat map from a tag string to its parent dimension and polarity.
 *
 * Usage:
 *   const info = TAG_TO_DIMENSION["soft_light"];
 *   // → { dimension: "lighting", direction: "low" }
 */
export const TAG_TO_DIMENSION: Record<
  string,
  { dimension: string; direction: "low" | "high" }
> = {};

for (const def of DIMENSION_DEFINITIONS) {
  for (const tag of def.lowTags) {
    TAG_TO_DIMENSION[tag] = { dimension: def.dimension, direction: "low" };
  }
  for (const tag of def.highTags) {
    TAG_TO_DIMENSION[tag] = { dimension: def.dimension, direction: "high" };
  }
}

// ---------------------------------------------------------------------------
// Helper: look up dimension metadata by key
// ---------------------------------------------------------------------------

/** Returns the DimensionDefinition for a given dimension key, or undefined. */
export function getDimensionDefinition(
  dimension: string
): DimensionDefinition | undefined {
  return DIMENSION_DEFINITIONS.find((d) => d.dimension === dimension);
}
