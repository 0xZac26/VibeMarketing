import { z } from "zod";

/**
 * Zod schema for a single question option.
 * Each option must have a unique id, a human-readable label, a reference to
 * an image file, and one or more aesthetic tags.
 */
export const QuestionOptionSchema = z.object({
  /** Identifier for this option — used to link responses back to metadata */
  id: z.string().min(1, "Option id must not be empty"),

  /** Human-readable label shown in the UI */
  label: z.string().min(1, "Option label must not be empty"),

  /** Filename of the image associated with this option (relative to the question folder) */
  file: z.string().min(1, "Option file must not be empty"),

  /** Aesthetic tags this option contributes to the user's profile */
  tags: z
    .array(z.string().min(1, "Tag must not be empty"))
    .min(1, "Each option must have at least one tag"),
});

/**
 * Zod schema for the full question metadata JSON.
 * This is what gets read from each question folder's `metadata.json` file.
 */
export const QuestionMetadataSchema = z.object({
  /**
   * Unique identifier for this question.
   * Must contain only alphanumeric characters and underscores so it can be
   * safely used as a database key or URL segment.
   */
  id: z
    .string()
    .regex(
      /^[a-zA-Z0-9_]+$/,
      "Question id must only contain alphanumeric characters and underscores"
    )
    .min(1, "Question id must not be empty"),

  /** The style of question — affects how the UI renders and how responses are scored */
  type: z.enum(["pairwise", "multiple_choice"], {
    errorMap: () => ({
      message: 'Question type must be either "pairwise" or "multiple_choice"',
    }),
  }),

  /**
   * The aesthetic dimension this question probes (e.g. "lighting", "saturation").
   * Used to group responses and derive dimension scores in the profile.
   */
  dimension: z.string().min(1, "Dimension must not be empty"),

  /** The question text shown to the user */
  prompt: z.string().min(1, "Prompt must not be empty"),

  /**
   * Available answer options.
   * Pairwise questions must have exactly 2; multiple_choice questions can have more.
   * We enforce a minimum of 2 for both to ensure the question is answerable.
   */
  options: z
    .array(QuestionOptionSchema)
    .min(2, "Each question must have at least 2 options"),
});

/** Inferred TypeScript type matching the Zod schema — matches QuestionMetadata from types.ts */
export type QuestionMetadataInput = z.input<typeof QuestionMetadataSchema>;
export type QuestionMetadataOutput = z.output<typeof QuestionMetadataSchema>;
