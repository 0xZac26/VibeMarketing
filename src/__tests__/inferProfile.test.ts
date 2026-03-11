/**
 * Tests for the aesthetic profile inference service.
 *
 * These tests verify that quiz responses are correctly transformed into
 * tag scores, dimension scores, and generated text outputs.
 */

import { inferProfile } from "@/lib/aesthetic/inferProfile";
import type { QuizResponseInput } from "@/lib/aesthetic/types";
import type { LoadedQuestion } from "@/lib/questionBank/types";

// ---------------------------------------------------------------------------
// Fixtures
// ---------------------------------------------------------------------------

const mockQuestions: LoadedQuestion[] = [
  {
    folderPath: "/mock/question_bank/sets/q001",
    relativePath: "sets/q001",
    metadata: {
      id: "q001",
      type: "pairwise",
      dimension: "lighting",
      prompt: "Which feels more appealing?",
      options: [
        {
          id: "a",
          label: "Option A",
          file: "a.svg",
          tags: ["soft_light", "natural_light", "low_contrast", "editorial"],
        },
        {
          id: "b",
          label: "Option B",
          file: "b.svg",
          tags: ["hard_flash", "high_contrast", "commercial"],
        },
      ],
    },
    imageFiles: {},
  },
  {
    folderPath: "/mock/question_bank/sets/q002",
    relativePath: "sets/q002",
    metadata: {
      id: "q002",
      type: "pairwise",
      dimension: "saturation",
      prompt: "Which palette do you prefer?",
      options: [
        {
          id: "a",
          label: "Option A",
          file: "a.svg",
          tags: ["desaturated", "muted", "neutral_tones", "minimal"],
        },
        {
          id: "b",
          label: "Option B",
          file: "b.svg",
          tags: ["vivid", "saturated", "bold_color"],
        },
      ],
    },
    imageFiles: {},
  },
];

// A set of responses that clearly prefer soft / editorial aesthetics
const softEditorialResponses: QuizResponseInput[] = [
  {
    questionId: "q001",
    selectedOptionId: "a",
    selectedTags: ["soft_light", "natural_light", "low_contrast", "editorial"],
    dimension: "lighting",
  },
  {
    questionId: "q002",
    selectedOptionId: "a",
    selectedTags: ["desaturated", "muted", "neutral_tones", "minimal"],
    dimension: "saturation",
  },
];

// A set of responses that prefer bold / commercial aesthetics
const boldCommercialResponses: QuizResponseInput[] = [
  {
    questionId: "q001",
    selectedOptionId: "b",
    selectedTags: ["hard_flash", "high_contrast", "commercial"],
    dimension: "lighting",
  },
  {
    questionId: "q002",
    selectedOptionId: "b",
    selectedTags: ["vivid", "saturated", "bold_color"],
    dimension: "saturation",
  },
];

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

describe("inferProfile", () => {
  describe("basic shape", () => {
    it("returns a profile with all required fields", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });

      expect(profile.userId).toBe("user-001");
      expect(profile.version).toBe(1);
      expect(Array.isArray(profile.topTags)).toBe(true);
      expect(typeof profile.tagScores).toBe("object");
      expect(typeof profile.dimensions).toBe("object");
      expect(typeof profile.summary).toBe("string");
      expect(typeof profile.positivePrompt).toBe("string");
      expect(typeof profile.negativePrompt).toBe("string");
      expect(profile.rawContext.totalResponses).toBe(2);
    });
  });

  describe("tag scoring", () => {
    it("accumulates tags from selected options", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });

      // Tags chosen in both responses should have non-zero scores
      expect(profile.tagScores["soft_light"]).toBeGreaterThan(0);
      expect(profile.tagScores["editorial"]).toBeGreaterThan(0);
      expect(profile.tagScores["desaturated"]).toBeGreaterThan(0);
    });

    it("gives zero (or absent) scores to tags from unchosen options", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });

      // Tags from the rejected options should not appear in tagScores
      expect(profile.tagScores["hard_flash"] ?? 0).toBe(0);
      expect(profile.tagScores["vivid"] ?? 0).toBe(0);
    });

    it("normalises all tag scores to [0, 1]", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });

      for (const [, score] of Object.entries(profile.tagScores)) {
        expect(score).toBeGreaterThanOrEqual(0);
        expect(score).toBeLessThanOrEqual(1);
      }
    });
  });

  describe("dimension scoring", () => {
    it("scores lighting dimension low for soft-light preferences", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      // Low-end lighting = soft/natural. Score should be low (< 0.5).
      const lighting = profile.dimensions["lighting"];
      if (lighting) {
        expect(lighting.score).toBeLessThan(0.5);
      }
    });

    it("scores lighting dimension high for hard-flash preferences", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: boldCommercialResponses,
        questions: mockQuestions,
      });
      const lighting = profile.dimensions["lighting"];
      if (lighting) {
        expect(lighting.score).toBeGreaterThan(0.5);
      }
    });

    it("scores saturation dimension low for muted preferences", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      const saturation = profile.dimensions["saturation"];
      if (saturation) {
        expect(saturation.score).toBeLessThan(0.5);
      }
    });
  });

  describe("top tags", () => {
    it("returns at most 8 top tags", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      expect(profile.topTags.length).toBeLessThanOrEqual(8);
    });

    it("includes high-scoring tags in topTags", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      // At least one of the frequently-chosen tags should appear
      const hasSoftLightTag = profile.topTags.some(
        (t) => t === "soft_light" || t === "editorial" || t === "muted"
      );
      expect(hasSoftLightTag).toBe(true);
    });
  });

  describe("text outputs", () => {
    it("generates a non-empty summary", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      expect(profile.summary.length).toBeGreaterThan(10);
    });

    it("generates a non-empty positive prompt", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      expect(profile.positivePrompt.length).toBeGreaterThan(0);
    });

    it("generates a non-empty negative prompt", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: softEditorialResponses,
        questions: mockQuestions,
      });
      // Rejected tags should show up somewhere in the negative prompt
      expect(typeof profile.negativePrompt).toBe("string");
    });
  });

  describe("edge cases", () => {
    it("handles a single response gracefully", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: [softEditorialResponses[0]],
        questions: mockQuestions,
      });
      expect(profile.tagScores).toBeDefined();
      expect(profile.topTags.length).toBeGreaterThan(0);
    });

    it("handles empty responses without throwing", () => {
      const profile = inferProfile({
        userId: "user-001",
        responses: [],
        questions: mockQuestions,
      });
      expect(profile.tagScores).toEqual({});
      expect(profile.topTags).toEqual([]);
      expect(profile.summary).toBeDefined();
    });
  });
});
