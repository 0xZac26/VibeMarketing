import { NextRequest, NextResponse } from "next/server";
import { loadQuestionBank } from "@/lib/questionBank/loader";

// GET - Admin endpoint to list all loaded questions with metadata and errors
// Server-side only route, no auth needed for MVP
export async function GET(_request: NextRequest) {
  try {
    // Always do a fresh load for admin (not cached) so metadata is up-to-date
    const { questions, errors, totalScanned, validCount } = await loadQuestionBank();

    const questionsWithMeta = questions.map((q) => ({
      questionId: q.metadata.id,
      type: q.metadata.type,
      dimension: q.metadata.dimension,
      prompt: q.metadata.prompt,
      relativePath: q.relativePath,
      folderPath: q.folderPath,
      options: q.metadata.options.map((option) => ({
        id: option.id,
        label: option.label,
        file: option.file,
        tags: option.tags,
        imageFilePath: q.imageFiles[option.id] ?? null,
      })),
    }));

    return NextResponse.json({
      questions: questionsWithMeta,
      errors,
      stats: {
        totalScanned,
        validCount,
        errorCount: errors.length,
      },
    });
  } catch (error) {
    console.error("[GET /api/admin/questions]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
