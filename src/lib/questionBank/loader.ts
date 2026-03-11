/**
 * Question Bank Loader
 *
 * Scans the question bank directory, reads each question's metadata.json,
 * validates it against the Zod schema, and verifies that all referenced image
 * files exist on disk. Invalid questions are skipped with logged errors rather
 * than crashing the application.
 *
 * Directory convention:
 *   <QUESTION_BANK_PATH>/
 *     sets/
 *       <question-folder>/
 *         metadata.json    ← required
 *         <image files>    ← referenced in metadata.options[].file
 */

import fs from "fs/promises";
import path from "path";

import { QuestionMetadataSchema } from "@/lib/questionBank/schema";
import type {
  LoadedQuestion,
  QuestionBankError,
  QuestionBankLoadResult,
} from "@/lib/questionBank/types";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

/**
 * Root of the question bank on disk.
 * Override via the QUESTION_BANK_PATH environment variable; defaults to
 * `./question_bank` relative to the current working directory.
 */
function getQuestionBankRoot(): string {
  return process.env.QUESTION_BANK_PATH ?? path.resolve(process.cwd(), "question_bank");
}

// ---------------------------------------------------------------------------
// Core loader
// ---------------------------------------------------------------------------

/**
 * Loads all valid questions from the question bank.
 *
 * Algorithm:
 * 1. Resolve the `sets/` subdirectory inside the bank root.
 * 2. Read the top-level directory entries (each is a question folder).
 * 3. For each folder, read and parse `metadata.json`.
 * 4. Validate the parsed JSON with Zod.
 * 5. Verify that every option's image file exists on disk.
 * 6. Collect successes and errors independently — never throw.
 */
export async function loadQuestionBank(): Promise<QuestionBankLoadResult> {
  const bankRoot = getQuestionBankRoot();
  const setsDir = path.join(bankRoot, "sets");

  const questions: LoadedQuestion[] = [];
  const errors: QuestionBankError[] = [];
  let totalScanned = 0;

  // Ensure the sets directory exists before scanning
  try {
    await fs.access(setsDir);
  } catch {
    const msg = `Question bank sets directory not found: ${setsDir}`;
    console.error(`[QuestionBank] ${msg}`);
    return { questions, errors: [{ path: setsDir, error: msg }], totalScanned: 0, validCount: 0 };
  }

  // Read top-level entries inside sets/
  let entries: string[];
  try {
    entries = await fs.readdir(setsDir);
  } catch (err) {
    const msg = `Failed to read sets directory: ${String(err)}`;
    console.error(`[QuestionBank] ${msg}`);
    return { questions, errors: [{ path: setsDir, error: msg }], totalScanned: 0, validCount: 0 };
  }

  for (const entry of entries) {
    const folderPath = path.join(setsDir, entry);
    const relativePath = path.join("sets", entry);

    // Skip files — only process directories
    let stat: Awaited<ReturnType<typeof fs.stat>>;
    try {
      stat = await fs.stat(folderPath);
    } catch (err) {
      errors.push({ path: folderPath, error: `Could not stat entry: ${String(err)}` });
      continue;
    }

    if (!stat.isDirectory()) {
      continue;
    }

    totalScanned++;

    // ------------------------------------------------------------------
    // Step 1: Read metadata.json
    // ------------------------------------------------------------------
    const metadataPath = path.join(folderPath, "metadata.json");
    let rawJson: string;
    try {
      rawJson = await fs.readFile(metadataPath, "utf-8");
    } catch (err) {
      const msg = `Missing or unreadable metadata.json: ${String(err)}`;
      console.warn(`[QuestionBank] Skipping "${relativePath}" — ${msg}`);
      errors.push({ path: metadataPath, error: msg });
      continue;
    }

    // ------------------------------------------------------------------
    // Step 2: Parse JSON
    // ------------------------------------------------------------------
    let parsed: unknown;
    try {
      parsed = JSON.parse(rawJson);
    } catch (err) {
      const msg = `Invalid JSON in metadata.json: ${String(err)}`;
      console.warn(`[QuestionBank] Skipping "${relativePath}" — ${msg}`);
      errors.push({ path: metadataPath, error: msg });
      continue;
    }

    // ------------------------------------------------------------------
    // Step 3: Validate with Zod
    // ------------------------------------------------------------------
    const result = QuestionMetadataSchema.safeParse(parsed);
    if (!result.success) {
      const msg = `Schema validation failed: ${result.error.issues
        .map((i) => `${i.path.join(".")}: ${i.message}`)
        .join("; ")}`;
      console.warn(`[QuestionBank] Skipping "${relativePath}" — ${msg}`);
      errors.push({ path: metadataPath, error: msg });
      continue;
    }

    const metadata = result.data;

    // ------------------------------------------------------------------
    // Step 4: Verify image files exist on disk
    // ------------------------------------------------------------------
    const imageFiles: Record<string, string> = {};
    let imageError = false;

    for (const option of metadata.options) {
      const imagePath = path.join(folderPath, option.file);
      try {
        await fs.access(imagePath);
        imageFiles[option.id] = imagePath;
      } catch {
        const msg = `Image file not found for option "${option.id}": ${imagePath}`;
        console.warn(`[QuestionBank] Skipping "${relativePath}" — ${msg}`);
        errors.push({ path: imagePath, error: msg });
        imageError = true;
        break;
      }
    }

    if (imageError) {
      continue;
    }

    // ------------------------------------------------------------------
    // All checks passed — record this question
    // ------------------------------------------------------------------
    questions.push({
      folderPath,
      relativePath,
      metadata,
      imageFiles,
    });
  }

  console.info(
    `[QuestionBank] Loaded ${questions.length}/${totalScanned} questions` +
      (errors.length > 0 ? ` (${errors.length} error(s))` : "")
  );

  return {
    questions,
    errors,
    totalScanned,
    validCount: questions.length,
  };
}

// ---------------------------------------------------------------------------
// Server-side cache
// ---------------------------------------------------------------------------

/**
 * Cached loader for server-side use.
 *
 * On the first call the question bank is scanned from disk; subsequent calls
 * return the cached result for the lifetime of the Node.js process. This
 * avoids redundant filesystem I/O on every request while still supporting hot
 * reloads in development (restart the dev server to pick up bank changes).
 *
 * In a future iteration this could be replaced with a Redis-backed cache or
 * an inotify/watch-based invalidation strategy.
 */
type CachedResult = QuestionBankLoadResult & { loadedAt: Date };

const globalCache = globalThis as unknown as {
  __questionBankCache: CachedResult | undefined;
};

export async function getCachedQuestionBank(): Promise<QuestionBankLoadResult> {
  if (globalCache.__questionBankCache) {
    return globalCache.__questionBankCache;
  }

  const result = await loadQuestionBank();
  const cached: CachedResult = { ...result, loadedAt: new Date() };

  // Only persist the cache outside of production hot-reload cycles
  if (process.env.NODE_ENV !== "development") {
    globalCache.__questionBankCache = cached;
  }

  return cached;
}

/**
 * Clears the server-side cache, forcing the next call to `getCachedQuestionBank`
 * to re-scan the filesystem. Useful in tests and administrative endpoints.
 */
export function clearQuestionBankCache(): void {
  globalCache.__questionBankCache = undefined;
}
