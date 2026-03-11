/**
 * Tests for the generation prompt composer.
 *
 * Verifies that user intent is preserved, aesthetic context is blended in,
 * and the output shape is always valid.
 */

import { composePrompt } from "@/lib/generation/composePrompt";
import type { GenerationInput } from "@/lib/generation/types";
import type { AestheticProfile } from "@/lib/aesthetic/types";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const softEditorialProfile: AestheticProfile = {
  userId: "user-001",
  version: 1,
  topTags: ["soft_light", "editorial", "natural_light", "minimal", "muted"],
  tagScores: {
    soft_light: 1.0,
    editorial: 0.9,
    natural_light: 0.8,
    minimal: 0.7,
    muted: 0.6,
    hard_flash: 0.0,
    commercial: 0.0,
    vivid: 0.0,
  },
  dimensions: {
    lighting: {
      dimension: "lighting",
      score: 0.15, // strong soft-light preference
      label: "Hard & Flash",
      oppositLabel: "Soft & Natural",
    },
    saturation: {
      dimension: "saturation",
      score: 0.2,  // low saturation preference
      label: "Vivid & Bold",
      oppositLabel: "Muted & Neutral",
    },
    minimalism: {
      dimension: "minimalism",
      score: 0.8,  // high minimalism
      label: "Minimal & Clean",
      oppositLabel: "Rich & Textured",
    },
    cinematic: {
      dimension: "cinematic",
      score: 0.75, // editorial/cinematic
      label: "Cinematic & Editorial",
      oppositLabel: "Commercial & Studio",
    },
    warmth: {
      dimension: "warmth",
      score: 0.5,
      label: "Warm & Golden",
      oppositLabel: "Cool & Blue",
    },
    grain: {
      dimension: "grain",
      score: 0.4,
      label: "Film Grain & Analog",
      oppositLabel: "Clean & Digital",
    },
    realism: {
      dimension: "realism",
      score: 0.5,
      label: "Photorealistic",
      oppositLabel: "Stylized",
    },
    formality: {
      dimension: "formality",
      score: 0.4,
      label: "Formal & Polished",
      oppositLabel: "Candid & Natural",
    },
  },
  summary: "This user prefers soft editorial aesthetics with minimal compositions.",
  positivePrompt: "soft light, editorial, natural light, minimal composition",
  negativePrompt: "hard flash, commercial, vivid colors",
  rawContext: {
    totalResponses: 2,
    responseSummary: [],
  },
};

function makeInput(overrides?: Partial<GenerationInput>): GenerationInput {
  return {
    userPrompt: "Create a fashion portrait of a woman in a white dress",
    aestheticProfile: softEditorialProfile,
    mode: "image",
    ...overrides,
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("composePrompt", () => {
  describe("output shape", () => {
    it("returns all required fields", () => {
      const result = composePrompt(makeInput());
      expect(typeof result.finalPrompt).toBe("string");
      expect(typeof result.negativePrompt).toBe("string");
      expect(typeof result.styleSummary).toBe("string");
      expect(typeof result.jsonContext).toBe("object");
    });

    it("jsonContext has required fields", () => {
      const result = composePrompt(makeInput());
      expect(typeof result.jsonContext.userIntent).toBe("string");
      expect(typeof result.jsonContext.mode).toBe("string");
      expect(Array.isArray(result.jsonContext.aestheticKeywords)).toBe(true);
      expect(typeof result.jsonContext.profileVersion).toBe("number");
    });
  });

  describe("subject preservation", () => {
    it("keeps user subject at the start of the final prompt", () => {
      const result = composePrompt(makeInput());
      expect(result.finalPrompt.startsWith("Create a fashion portrait")).toBe(true);
    });

    it("works with different user subjects", () => {
      const result = composePrompt(makeInput({ userPrompt: "A cinematic shot of a city at night" }));
      expect(result.finalPrompt.startsWith("A cinematic shot of a city at night")).toBe(true);
    });

    it("trims extra whitespace from user prompt", () => {
      const result = composePrompt(makeInput({ userPrompt: "  Portrait of a dancer  " }));
      expect(result.finalPrompt.startsWith("Portrait of a dancer")).toBe(true);
    });
  });

  describe("aesthetic blending", () => {
    it("includes aesthetic keywords from the profile in the final prompt", () => {
      const result = composePrompt(makeInput());
      // Some top tags should appear somewhere in the final prompt
      const hasAestheticContent =
        result.finalPrompt.includes("soft light") ||
        result.finalPrompt.includes("editorial") ||
        result.finalPrompt.includes("minimal") ||
        result.finalPrompt.includes("natural light");
      expect(hasAestheticContent).toBe(true);
    });

    it("includes lighting context for strongly skewed profiles", () => {
      const result = composePrompt(makeInput());
      // Score 0.15 = strong soft preference → should add soft diffused lighting
      expect(result.finalPrompt).toContain("soft diffused lighting");
    });

    it("includes cinematic mood for high cinematic scores", () => {
      const result = composePrompt(makeInput());
      expect(result.finalPrompt).toContain("cinematic");
    });

    it("includes minimal composition for high minimalism scores", () => {
      const result = composePrompt(makeInput());
      expect(result.finalPrompt).toContain("minimal");
    });
  });

  describe("negative prompt", () => {
    it("uses the negative prompt from the profile", () => {
      const result = composePrompt(makeInput());
      expect(result.negativePrompt).toBe(softEditorialProfile.negativePrompt);
    });
  });

  describe("mode handling", () => {
    const modes = ["image", "video", "concept", "prompt_only"] as const;

    for (const mode of modes) {
      it(`returns valid output for mode "${mode}"`, () => {
        const result = composePrompt(makeInput({ mode }));
        expect(result.finalPrompt.length).toBeGreaterThan(0);
        expect(result.jsonContext.mode).toBe(mode);
      });
    }

    it("mentions mode in the style summary", () => {
      const imageResult = composePrompt(makeInput({ mode: "image" }));
      const videoResult = composePrompt(makeInput({ mode: "video" }));
      expect(imageResult.styleSummary).toMatch(/image/i);
      expect(videoResult.styleSummary).toMatch(/video/i);
    });
  });

  describe("parameters", () => {
    it("includes parameters in jsonContext when provided", () => {
      const result = composePrompt(
        makeInput({ parameters: { width: 1024, height: 768, steps: 30 } })
      );
      expect(result.jsonContext.parameters).toEqual({ width: 1024, height: 768, steps: 30 });
    });

    it("omits parameters key when not provided", () => {
      const result = composePrompt(makeInput());
      expect(result.jsonContext.parameters).toBeUndefined();
    });
  });

  describe("jsonContext.aestheticKeywords", () => {
    it("is a non-empty array for a well-defined profile", () => {
      const result = composePrompt(makeInput());
      expect(result.jsonContext.aestheticKeywords.length).toBeGreaterThan(0);
    });

    it("matches strings in the finalPrompt", () => {
      const result = composePrompt(makeInput());
      // At least some keywords should appear in the final prompt
      const anyKeywordInPrompt = result.jsonContext.aestheticKeywords.some((kw) =>
        result.finalPrompt.toLowerCase().includes(kw.toLowerCase())
      );
      expect(anyKeywordInPrompt).toBe(true);
    });
  });
});
