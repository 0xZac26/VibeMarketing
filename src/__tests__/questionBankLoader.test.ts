/**
 * Tests for the question bank loader.
 *
 * Uses a temp directory with minimal fixture data so no real filesystem
 * question bank is required.
 */

import fs from "fs/promises";
import path from "path";
import os from "os";

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

async function createTempDir(): Promise<string> {
  return await fs.mkdtemp(path.join(os.tmpdir(), "aesthetic-test-"));
}

async function writeJson(filePath: string, data: unknown): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), "utf-8");
}

async function writeFile(filePath: string, content: string): Promise<void> {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, "utf-8");
}

// Build a valid metadata.json structure
function validMetadata(id: string) {
  return {
    id,
    type: "pairwise",
    dimension: "lighting",
    prompt: "Which feels more appealing?",
    options: [
      { id: "a", label: "Option A", file: "a.svg", tags: ["soft_light", "editorial"] },
      { id: "b", label: "Option B", file: "b.svg", tags: ["hard_flash", "commercial"] },
    ],
  };
}

// ---------------------------------------------------------------------------
// Tests
// ---------------------------------------------------------------------------

// We import the loader lazily inside each test so we can reset module state
// and override the env variable before each test group.

describe("loadQuestionBank", () => {
  let tmpDir: string;
  let setsDir: string;

  beforeEach(async () => {
    tmpDir = await createTempDir();
    setsDir = path.join(tmpDir, "sets");
    await fs.mkdir(setsDir, { recursive: true });
    // Point the env var at the temp dir
    process.env.QUESTION_BANK_PATH = tmpDir;
  });

  afterEach(async () => {
    await fs.rm(tmpDir, { recursive: true, force: true });
    delete process.env.QUESTION_BANK_PATH;
  });

  it("returns empty questions when no question folders exist", async () => {
    // Dynamic import so env var is fresh
    const { loadQuestionBank } = await import("@/lib/questionBank/loader");
    const result = await loadQuestionBank();

    expect(result.questions).toHaveLength(0);
    expect(result.errors).toHaveLength(0);
    expect(result.totalScanned).toBe(0);
    expect(result.validCount).toBe(0);
  });

  it("loads a single valid question with both image files", async () => {
    const qDir = path.join(setsDir, "q001");
    await writeJson(path.join(qDir, "metadata.json"), validMetadata("q001"));
    await writeFile(path.join(qDir, "a.svg"), "<svg/>");
    await writeFile(path.join(qDir, "b.svg"), "<svg/>");

    const { loadQuestionBank } = await import("@/lib/questionBank/loader");
    const result = await loadQuestionBank();

    expect(result.questions).toHaveLength(1);
    expect(result.validCount).toBe(1);
    expect(result.errors).toHaveLength(0);
    expect(result.questions[0].metadata.id).toBe("q001");
    expect(result.questions[0].metadata.dimension).toBe("lighting");
    expect(result.questions[0].imageFiles["a"]).toContain("a.svg");
    expect(result.questions[0].imageFiles["b"]).toContain("b.svg");
  });

  it("loads multiple valid questions", async () => {
    for (const id of ["q001", "q002", "q003"]) {
      const qDir = path.join(setsDir, id);
      await writeJson(path.join(qDir, "metadata.json"), validMetadata(id));
      await writeFile(path.join(qDir, "a.svg"), "<svg/>");
      await writeFile(path.join(qDir, "b.svg"), "<svg/>");
    }

    const { loadQuestionBank } = await import("@/lib/questionBank/loader");
    const result = await loadQuestionBank();

    expect(result.questions).toHaveLength(3);
    expect(result.validCount).toBe(3);
    expect(result.totalScanned).toBe(3);
  });

  describe("error handling", () => {
    it("skips a folder missing metadata.json without crashing", async () => {
      // Valid question
      const validDir = path.join(setsDir, "q001");
      await writeJson(path.join(validDir, "metadata.json"), validMetadata("q001"));
      await writeFile(path.join(validDir, "a.svg"), "<svg/>");
      await writeFile(path.join(validDir, "b.svg"), "<svg/>");

      // Invalid folder — no metadata
      await fs.mkdir(path.join(setsDir, "q_broken"), { recursive: true });

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      expect(result.questions).toHaveLength(1);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].path).toContain("q_broken");
    });

    it("records an error for malformed metadata JSON", async () => {
      const qDir = path.join(setsDir, "q_bad_json");
      await fs.mkdir(qDir, { recursive: true });
      await fs.writeFile(path.join(qDir, "metadata.json"), "not valid json");

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      expect(result.questions).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].error).toBeTruthy();
    });

    it("records an error for metadata failing Zod validation", async () => {
      const qDir = path.join(setsDir, "q_invalid_schema");
      // Missing required fields
      await writeJson(path.join(qDir, "metadata.json"), { id: "q_bad" });

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      expect(result.questions).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
    });

    it("records an error when a referenced image file is missing", async () => {
      const qDir = path.join(setsDir, "q_missing_img");
      await writeJson(path.join(qDir, "metadata.json"), validMetadata("q_missing_img"));
      // a.svg exists but b.svg is missing
      await writeFile(path.join(qDir, "a.svg"), "<svg/>");

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      expect(result.questions).toHaveLength(0);
      expect(result.errors).toHaveLength(1);
      expect(result.errors[0].error).toMatch(/b\.svg/i);
    });

    it("continues loading valid questions after encountering invalid ones", async () => {
      // Valid question
      const validDir = path.join(setsDir, "q001");
      await writeJson(path.join(validDir, "metadata.json"), validMetadata("q001"));
      await writeFile(path.join(validDir, "a.svg"), "<svg/>");
      await writeFile(path.join(validDir, "b.svg"), "<svg/>");

      // Invalid (no metadata)
      await fs.mkdir(path.join(setsDir, "q_nometadata"), { recursive: true });

      // Another valid question
      const validDir2 = path.join(setsDir, "q002");
      await writeJson(path.join(validDir2, "metadata.json"), validMetadata("q002"));
      await writeFile(path.join(validDir2, "a.svg"), "<svg/>");
      await writeFile(path.join(validDir2, "b.svg"), "<svg/>");

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      expect(result.questions).toHaveLength(2);
      expect(result.errors).toHaveLength(1);
    });
  });

  describe("question structure", () => {
    it("populates folderPath and relativePath on each question", async () => {
      const qDir = path.join(setsDir, "q001");
      await writeJson(path.join(qDir, "metadata.json"), validMetadata("q001"));
      await writeFile(path.join(qDir, "a.svg"), "<svg/>");
      await writeFile(path.join(qDir, "b.svg"), "<svg/>");

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      const q = result.questions[0];
      expect(q.folderPath).toBeTruthy();
      expect(q.relativePath).toBeTruthy();
    });

    it("provides imageFiles with absolute paths for each option", async () => {
      const qDir = path.join(setsDir, "q001");
      await writeJson(path.join(qDir, "metadata.json"), validMetadata("q001"));
      await writeFile(path.join(qDir, "a.svg"), "<svg/>");
      await writeFile(path.join(qDir, "b.svg"), "<svg/>");

      const { loadQuestionBank } = await import("@/lib/questionBank/loader");
      const result = await loadQuestionBank();

      const q = result.questions[0];
      expect(path.isAbsolute(q.imageFiles["a"])).toBe(true);
      expect(path.isAbsolute(q.imageFiles["b"])).toBe(true);
    });
  });
});
