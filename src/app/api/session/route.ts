import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";

// POST - Create or get anonymous user session
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => ({}));
    const { sessionId } = body as { sessionId?: string };

    if (sessionId) {
      // Find existing user by sessionId
      const user = await prisma.user.findUnique({
        where: { sessionId },
      });

      if (!user) {
        return NextResponse.json(
          { error: "Session not found" },
          { status: 404 }
        );
      }

      return NextResponse.json({
        userId: user.id,
        sessionId: user.sessionId,
        createdAt: user.createdAt,
      });
    }

    // Create new user with generated sessionId
    const newSessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

    const user = await prisma.user.create({
      data: {
        sessionId: newSessionId,
      },
    });

    return NextResponse.json(
      {
        userId: user.id,
        sessionId: user.sessionId,
        createdAt: user.createdAt,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/session]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

// GET - Get current user info
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const sessionId = searchParams.get("sessionId");

    if (!sessionId) {
      return NextResponse.json(
        { error: "sessionId query parameter is required" },
        { status: 400 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { sessionId },
    });

    if (!user) {
      return NextResponse.json(
        { error: "Session not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({
      userId: user.id,
      sessionId: user.sessionId,
      name: user.name,
      createdAt: user.createdAt,
    });
  } catch (error) {
    console.error("[GET /api/session]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
