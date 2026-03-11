import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";

// POST - Save a quiz response
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, questionId, selectedOptionId } = body as {
      userId: string;
      questionId: string; // DB id of the QuizQuestion
      selectedOptionId: string;
    };

    if (!userId || !questionId || !selectedOptionId) {
      return NextResponse.json(
        { error: "userId, questionId, and selectedOptionId are required" },
        { status: 400 }
      );
    }

    // Look up the question to get metadata (tags and dimension)
    const dbQuestion = await prisma.quizQuestion.findUnique({
      where: { id: questionId },
    });

    if (!dbQuestion) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    // Parse the metadata JSON blob
    const metadata = JSON.parse(dbQuestion.metadata) as {
      id: string;
      dimension: string;
      prompt: string;
      options: Array<{ id: string; label: string; tags: string[]; file: string }>;
    };

    // Find the selected option to get its tags
    const selectedOption = metadata.options.find(
      (o) => o.id === selectedOptionId
    );

    if (!selectedOption) {
      return NextResponse.json(
        { error: `Option "${selectedOptionId}" not found in question` },
        { status: 400 }
      );
    }

    // Build the response data blob
    const responseData = JSON.stringify({
      questionId: metadata.id,
      dimension: metadata.dimension,
      selectedOptionId,
      selectedTags: selectedOption.tags,
    });

    // Check if the user already responded to this question (upsert logic)
    const existingResponse = await prisma.quizResponse.findFirst({
      where: { userId, questionId },
    });

    let quizResponse;
    if (existingResponse) {
      quizResponse = await prisma.quizResponse.update({
        where: { id: existingResponse.id },
        data: {
          selectedOptionId,
          responseData,
        },
      });
    } else {
      quizResponse = await prisma.quizResponse.create({
        data: {
          userId,
          questionId,
          selectedOptionId,
          responseData,
        },
      });
    }

    return NextResponse.json(
      { id: quizResponse.id, createdAt: quizResponse.createdAt },
      { status: existingResponse ? 200 : 201 }
    );
  } catch (error) {
    console.error("[POST /api/quiz/responses]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET - Get all responses for a user
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { error: "userId query parameter is required" },
        { status: 400 }
      );
    }

    const responses = await prisma.quizResponse.findMany({
      where: { userId },
      include: {
        question: {
          select: {
            id: true,
            questionId: true,
            dimension: true,
          },
        },
      },
      orderBy: { createdAt: "asc" },
    });

    const result = responses.map((r) => ({
      id: r.id,
      userId: r.userId,
      questionId: r.questionId,
      selectedOptionId: r.selectedOptionId,
      responseData: JSON.parse(r.responseData),
      createdAt: r.createdAt,
      question: r.question,
    }));

    return NextResponse.json(result);
  } catch (error) {
    console.error("[GET /api/quiz/responses]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
