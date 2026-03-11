import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getCachedQuestionBank } from "@/lib/questionBank/loader";

// GET - Load all questions from question bank
export async function GET(_request: NextRequest) {
  try {
    const { questions, errors, totalScanned, validCount } =
      await getCachedQuestionBank();

    // Sync valid questions to database (upsert by questionId)
    for (const loadedQuestion of questions) {
      await prisma.quizQuestion.upsert({
        where: { questionId: loadedQuestion.metadata.id },
        create: {
          questionId: loadedQuestion.metadata.id,
          sourcePath: loadedQuestion.relativePath,
          metadata: JSON.stringify(loadedQuestion.metadata),
          dimension: loadedQuestion.metadata.dimension,
          isValid: true,
        },
        update: {
          sourcePath: loadedQuestion.relativePath,
          metadata: JSON.stringify(loadedQuestion.metadata),
          dimension: loadedQuestion.metadata.dimension,
          isValid: true,
        },
      });
    }

    // Fetch the DB records so we can return the DB ids
    const dbQuestions = await prisma.quizQuestion.findMany({
      where: { isValid: true },
    });

    // Build a map from questionId to DB record
    const dbMap = new Map(dbQuestions.map((q) => [q.questionId, q]));

    // Build the sanitised response (no server-side file paths)
    const responseQuestions = questions.map((loadedQuestion) => {
      const dbRecord = dbMap.get(loadedQuestion.metadata.id);
      return {
        id: dbRecord?.id ?? null,
        questionId: loadedQuestion.metadata.id,
        dimension: loadedQuestion.metadata.dimension,
        prompt: loadedQuestion.metadata.prompt,
        options: loadedQuestion.metadata.options.map((option) => ({
          id: option.id,
          label: option.label,
          tags: option.tags,
          imageUrl: `/api/questions/${loadedQuestion.metadata.id}/images/${option.id}`,
        })),
        sourcePath: loadedQuestion.relativePath, // relative path only (not absolute)
      };
    });

    return NextResponse.json({
      questions: responseQuestions,
      errors,
      totalScanned,
      validCount,
    });
  } catch (error) {
    console.error("[GET /api/questions]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
