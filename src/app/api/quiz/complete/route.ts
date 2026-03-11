import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { getCachedQuestionBank } from "@/lib/questionBank/loader";
import { inferProfile } from "@/lib/aesthetic/inferProfile";
import type { QuizResponseInput } from "@/lib/aesthetic/types";

// POST - Complete quiz and generate profile
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId } = body as { userId: string };

    if (!userId) {
      return NextResponse.json(
        { error: "userId is required" },
        { status: 400 }
      );
    }

    // Verify user exists
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Fetch all quiz responses for user with question metadata
    const dbResponses = await prisma.quizResponse.findMany({
      where: { userId },
      include: { question: true },
      orderBy: { createdAt: "asc" },
    });

    if (dbResponses.length === 0) {
      return NextResponse.json(
        { error: "No quiz responses found for this user" },
        { status: 400 }
      );
    }

    // Load the question bank so inferProfile has full question context
    const { questions: loadedQuestions } = await getCachedQuestionBank();

    // Build QuizResponseInput array from DB responses
    const quizResponseInputs: QuizResponseInput[] = dbResponses.map((r) => {
      const parsed = JSON.parse(r.responseData) as {
        questionId: string;
        dimension: string;
        selectedOptionId: string;
        selectedTags: string[];
      };

      return {
        questionId: parsed.questionId, // the metadata questionId (e.g. "q001")
        selectedOptionId: r.selectedOptionId,
        selectedTags: parsed.selectedTags,
        dimension: parsed.dimension,
      };
    });

    // Call inferProfile
    const aestheticProfile = inferProfile({
      userId,
      responses: quizResponseInputs,
      questions: loadedQuestions,
    });

    // Determine the current version (increment if profile already exists)
    const latestProfile = await prisma.aestheticProfile.findFirst({
      where: { userId },
      orderBy: { version: "desc" },
    });
    const nextVersion = latestProfile ? latestProfile.version + 1 : 1;

    // Save/update AestheticProfile in DB
    const savedProfile = await prisma.aestheticProfile.create({
      data: {
        userId,
        version: nextVersion,
        tagScores: JSON.stringify(aestheticProfile.tagScores),
        dimensions: JSON.stringify(aestheticProfile.dimensions),
        summary: aestheticProfile.summary,
        positivePrompt: aestheticProfile.positivePrompt,
        negativePrompt: aestheticProfile.negativePrompt,
        rawContext: JSON.stringify(aestheticProfile.rawContext),
        topTags: JSON.stringify(aestheticProfile.topTags),
      },
    });

    return NextResponse.json({
      id: savedProfile.id,
      userId: savedProfile.userId,
      version: savedProfile.version,
      tagScores: JSON.parse(savedProfile.tagScores),
      dimensions: JSON.parse(savedProfile.dimensions),
      summary: savedProfile.summary,
      positivePrompt: savedProfile.positivePrompt,
      negativePrompt: savedProfile.negativePrompt,
      rawContext: JSON.parse(savedProfile.rawContext),
      topTags: JSON.parse(savedProfile.topTags),
      createdAt: savedProfile.createdAt,
    });
  } catch (error) {
    console.error("[POST /api/quiz/complete]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
