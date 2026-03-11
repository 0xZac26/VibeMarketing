export interface TagScore {
  tag: string;
  score: number;        // 0-1 normalized
  rawCount: number;
}

export interface DimensionScore {
  dimension: string;
  score: number;        // 0-1 (0=low end, 1=high end)
  label: string;        // human label e.g. "Soft & Natural"
  oppositLabel: string; // opposite end e.g. "Hard & Flash"
}

export interface AestheticProfile {
  userId: string;
  version: number;
  topTags: string[];
  tagScores: Record<string, number>;
  dimensions: Record<string, DimensionScore>;
  summary: string;
  positivePrompt: string;
  negativePrompt: string;
  rawContext: {
    totalResponses: number;
    responseSummary: Array<{ questionId: string; selectedOptionId: string; tags: string[] }>;
  };
}

export interface QuizResponseInput {
  questionId: string;
  selectedOptionId: string;
  selectedTags: string[];
  dimension: string;
}
