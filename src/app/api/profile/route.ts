import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";

// GET - Get latest aesthetic profile for user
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

    const profile = await prisma.aestheticProfile.findFirst({
      where: { userId },
      orderBy: { version: "desc" },
    });

    if (!profile) {
      return NextResponse.json(
        { error: "No profile found for this user" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      id: profile.id,
      userId: profile.userId,
      version: profile.version,
      tagScores: JSON.parse(profile.tagScores),
      dimensions: JSON.parse(profile.dimensions),
      summary: profile.summary,
      positivePrompt: profile.positivePrompt,
      negativePrompt: profile.negativePrompt,
      rawContext: JSON.parse(profile.rawContext),
      topTags: JSON.parse(profile.topTags),
      createdAt: profile.createdAt,
      updatedAt: profile.updatedAt,
    });
  } catch (error) {
    console.error("[GET /api/profile]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
