import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/client";
import { composePrompt } from "@/lib/generation/composePrompt";
import { generateWithBestProvider } from "@/lib/generation/providers";
import type { AestheticProfile } from "@/lib/aesthetic/types";
import type { GenerationMode } from "@/lib/generation/types";

// POST - Generate prompts/assets
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { userId, userPrompt, mode, parameters } = body as {
      userId: string;
      userPrompt: string;
      mode: GenerationMode;
      parameters?: Record<string, unknown>;
    };

    if (!userId || !userPrompt || !mode) {
      return NextResponse.json(
        { error: "userId, userPrompt, and mode are required" },
        { status: 400 }
      );
    }

    // Validate mode
    const validModes: GenerationMode[] = ["image", "video", "concept", "prompt_only"];
    if (!validModes.includes(mode)) {
      return NextResponse.json(
        { error: `mode must be one of: ${validModes.join(", ")}` },
        { status: 400 }
      );
    }

    // Verify user exists
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Fetch user's latest aesthetic profile
    const dbProfile = await prisma.aestheticProfile.findFirst({
      where: { userId },
      orderBy: { version: "desc" },
    });

    if (!dbProfile) {
      return NextResponse.json(
        { error: "No aesthetic profile found for this user. Complete the quiz first." },
        { status: 404 }
      );
    }

    // Reconstruct AestheticProfile from DB JSON fields
    const aestheticProfile: AestheticProfile = {
      userId: dbProfile.userId,
      version: dbProfile.version,
      tagScores: JSON.parse(dbProfile.tagScores),
      dimensions: JSON.parse(dbProfile.dimensions),
      summary: dbProfile.summary,
      positivePrompt: dbProfile.positivePrompt,
      negativePrompt: dbProfile.negativePrompt,
      rawContext: JSON.parse(dbProfile.rawContext),
      topTags: JSON.parse(dbProfile.topTags),
    };

    // Compose the prompt using the aesthetic profile
    const generationOutput = composePrompt({
      userPrompt,
      aestheticProfile,
      mode,
      parameters,
    });

    // Save GenerationRequest to DB
    const generationRequest = await prisma.generationRequest.create({
      data: {
        userId,
        profileId: dbProfile.id,
        userPrompt,
        mode,
        parameters: JSON.stringify(parameters ?? {}),
      },
    });

    // Attempt provider generation if API keys available
    let providerResult;
    if (mode !== "prompt_only") {
      try {
        providerResult = await generateWithBestProvider(
          generationOutput.finalPrompt,
          generationOutput.negativePrompt,
          parameters
        );
      } catch (providerError) {
        console.warn("[POST /api/generate] Provider generation failed:", providerError);
        providerResult = {
          provider: "none",
          status: "error" as const,
          error: providerError instanceof Error ? providerError.message : String(providerError),
        };
      }
    }

    // Save GenerationResult to DB
    const generationResult = await prisma.generationResult.create({
      data: {
        generationRequestId: generationRequest.id,
        finalPrompt: generationOutput.finalPrompt,
        negativePrompt: generationOutput.negativePrompt,
        styleSummary: generationOutput.styleSummary,
        outputData: JSON.stringify({
          jsonContext: generationOutput.jsonContext,
          providerResult: providerResult ?? null,
        }),
      },
    });

    return NextResponse.json(
      {
        generationRequestId: generationRequest.id,
        generationResultId: generationResult.id,
        result: generationOutput,
        ...(providerResult ? { providerResult } : {}),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("[POST /api/generate]", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
