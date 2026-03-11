export interface QuestionOption {
  id: string;
  label: string;
  file: string;
  tags: string[];
}

export interface QuestionMetadata {
  id: string;
  type: "pairwise" | "multiple_choice";
  dimension: string;
  prompt: string;
  options: QuestionOption[];
}

export interface LoadedQuestion {
  folderPath: string;       // absolute path to question folder
  relativePath: string;     // relative path from question bank root
  metadata: QuestionMetadata;
  imageFiles: Record<string, string>; // optionId -> absolute file path
}

export interface QuestionBankLoadResult {
  questions: LoadedQuestion[];
  errors: QuestionBankError[];
  totalScanned: number;
  validCount: number;
}

export interface QuestionBankError {
  path: string;
  error: string;
}
