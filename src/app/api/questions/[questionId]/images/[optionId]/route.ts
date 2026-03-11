import { NextRequest, NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { prisma } from "@/lib/db/client";
import { getCachedQuestionBank } from "@/lib/questionBank/loader";

const CONTENT_TYPES: Record<string, string> = {
  ".svg": "image/svg+xml",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
};

// GET - Serve a question image
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ questionId: string; optionId: string }> }
) {
  try {
    const { questionId, optionId } = await params;

    // Load the question from DB to get sourcePath
    const dbQuestion = await prisma.quizQuestion.findUnique({
      where: { questionId },
    });

    if (!dbQuestion) {
      return NextResponse.json({ error: "Question not found" }, { status: 404 });
    }

    // Load the question bank to get the actual image file path
    const { questions } = await getCachedQuestionBank();
    const loadedQuestion = questions.find(
      (q) => q.metadata.id === questionId
    );

    if (!loadedQuestion) {
      return NextResponse.json({ error: "Question not found in bank" }, { status: 404 });
    }

    // Look up the image file path for the given optionId
    const imagePath = loadedQuestion.imageFiles[optionId];

    if (!imagePath) {
      return NextResponse.json({ error: "Image not found for option" }, { status: 404 });
    }

    // Determine content type from file extension
    const ext = path.extname(imagePath).toLowerCase();
    const contentType = CONTENT_TYPES[ext];

    if (!contentType) {
      return NextResponse.json(
        { error: "Unsupported image format" },
        { status: 415 }
      );
    }

    // Read the image file
    let imageBuffer: Buffer;
    try {
      imageBuffer = await fs.readFile(imagePath);
    } catch {
      return NextResponse.json({ error: "Image file not found" }, { status: 404 });
    }

    return new NextResponse(imageBuffer as unknown as BodyInit, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "public, max-age=86400, immutable",
      },
    });
  } catch (error) {
    console.error("[GET /api/questions/[questionId]/images/[optionId]]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
