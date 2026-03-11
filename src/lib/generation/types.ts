export type GenerationMode = "image" | "video" | "concept" | "prompt_only";

export interface GenerationInput {
  userPrompt: string;
  aestheticProfile: import("../aesthetic/types").AestheticProfile;
  mode: GenerationMode;
  parameters?: Record<string, unknown>;
}

export interface GenerationOutput {
  finalPrompt: string;
  negativePrompt: string;
  styleSummary: string;
  jsonContext: {
    userIntent: string;
    mode: GenerationMode;
    aestheticKeywords: string[];
    profileVersion: number;
    parameters?: Record<string, unknown>;
  };
}

export interface ProviderResult {
  provider: string;
  status: "success" | "error" | "skipped";
  output?: unknown;
  error?: string;
}
