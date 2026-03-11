/**
 * Generation Provider Registry
 *
 * Defines the GenerationProvider interface and a registry of concrete
 * provider implementations. Providers are checked for availability at
 * runtime based on environment variables, so the system degrades gracefully
 * when API keys are absent.
 *
 * Provider priority (highest first):
 *   1. OpenAIProvider     — requires OPENAI_API_KEY
 *   2. ReplicateProvider  — requires REPLICATE_API_TOKEN
 *   3. PromptOnlyProvider — always available (returns prompt text, no generation)
 */

import type { ProviderResult } from "@/lib/generation/types";

// ---------------------------------------------------------------------------
// Interface
// ---------------------------------------------------------------------------

export interface GenerationProvider {
  /** Unique display name for this provider, used in logs and ProviderResult. */
  name: string;

  /**
   * Returns true when the provider has the credentials / config it needs to
   * attempt generation. Called before `generate` to skip unavailable providers.
   */
  isAvailable(): boolean;

  /**
   * Attempt to generate content for the given prompts and parameters.
   *
   * Implementations must never throw — any error should be caught and returned
   * as a ProviderResult with status "error".
   */
  generate(
    prompt: string,
    negativePrompt: string,
    parameters?: Record<string, unknown>
  ): Promise<ProviderResult>;
}

// ---------------------------------------------------------------------------
// PromptOnlyProvider
// ---------------------------------------------------------------------------

/**
 * A no-op provider that is always available.
 *
 * Instead of calling an external API it simply returns the composed prompt
 * text as the output. Useful for:
 *   - The "prompt_only" generation mode
 *   - Fallback when no other provider is configured
 *   - Local development without API credentials
 */
class PromptOnlyProvider implements GenerationProvider {
  name = "PromptOnly";

  isAvailable(): boolean {
    // This provider has no external dependencies — always ready
    return true;
  }

  async generate(
    prompt: string,
    negativePrompt: string,
    parameters?: Record<string, unknown>
  ): Promise<ProviderResult> {
    return {
      provider: this.name,
      status: "success",
      output: {
        prompt,
        negativePrompt,
        parameters: parameters ?? {},
        note: "No external generation was performed. This is the composed prompt ready for use.",
      },
    };
  }
}

// ---------------------------------------------------------------------------
// OpenAIProvider (stub)
// ---------------------------------------------------------------------------

/**
 * Stub provider for OpenAI image generation (DALL-E 3 / gpt-image-1).
 *
 * To activate: set OPENAI_API_KEY in your environment.
 *
 * TODO: Replace the stub body of `generate` with a real call:
 *   import OpenAI from "openai";
 *   const client = new OpenAI();
 *   const response = await client.images.generate({ model: "dall-e-3", prompt, n: 1, size: "1024x1024" });
 */
class OpenAIProvider implements GenerationProvider {
  name = "OpenAI";

  isAvailable(): boolean {
    return Boolean(process.env.OPENAI_API_KEY);
  }

  async generate(
    prompt: string,
    negativePrompt: string,
    parameters?: Record<string, unknown>
  ): Promise<ProviderResult> {
    if (!this.isAvailable()) {
      return {
        provider: this.name,
        status: "skipped",
        error: "OPENAI_API_KEY is not set",
      };
    }

    // -----------------------------------------------------------------
    // STUB — replace this block with a real OpenAI API call
    // -----------------------------------------------------------------
    try {
      // Example (uncomment and install the openai package):
      // const { default: OpenAI } = await import("openai");
      // const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      // const response = await client.images.generate({
      //   model: (parameters?.model as string) ?? "dall-e-3",
      //   prompt,
      //   n: 1,
      //   size: (parameters?.size as "1024x1024") ?? "1024x1024",
      // });
      // return { provider: this.name, status: "success", output: response.data };

      console.warn(
        "[OpenAIProvider] Stub invoked — no real API call was made. " +
          "Implement the generate method to enable OpenAI generation."
      );

      return {
        provider: this.name,
        status: "success",
        output: {
          stub: true,
          prompt,
          negativePrompt,
          parameters,
          message:
            "OpenAI provider is a stub. Replace this with a real openai.images.generate() call.",
        },
      };
    } catch (err) {
      return {
        provider: this.name,
        status: "error",
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
}

// ---------------------------------------------------------------------------
// ReplicateProvider (stub)
// ---------------------------------------------------------------------------

/**
 * Stub provider for Replicate (Stable Diffusion, FLUX, etc.).
 *
 * To activate: set REPLICATE_API_TOKEN in your environment.
 *
 * TODO: Replace the stub body of `generate` with a real call:
 *   import Replicate from "replicate";
 *   const replicate = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
 *   const output = await replicate.run("black-forest-labs/flux-schnell", { input: { prompt } });
 */
class ReplicateProvider implements GenerationProvider {
  name = "Replicate";

  isAvailable(): boolean {
    return Boolean(process.env.REPLICATE_API_TOKEN);
  }

  async generate(
    prompt: string,
    negativePrompt: string,
    parameters?: Record<string, unknown>
  ): Promise<ProviderResult> {
    if (!this.isAvailable()) {
      return {
        provider: this.name,
        status: "skipped",
        error: "REPLICATE_API_TOKEN is not set",
      };
    }

    // -----------------------------------------------------------------
    // STUB — replace this block with a real Replicate API call
    // -----------------------------------------------------------------
    try {
      // Example (uncomment and install the replicate package):
      // const { default: Replicate } = await import("replicate");
      // const client = new Replicate({ auth: process.env.REPLICATE_API_TOKEN });
      // const output = await client.run(
      //   (parameters?.model as `${string}/${string}`) ?? "black-forest-labs/flux-schnell",
      //   {
      //     input: {
      //       prompt,
      //       negative_prompt: negativePrompt,
      //       ...(parameters ?? {}),
      //     },
      //   }
      // );
      // return { provider: this.name, status: "success", output };

      console.warn(
        "[ReplicateProvider] Stub invoked — no real API call was made. " +
          "Implement the generate method to enable Replicate generation."
      );

      return {
        provider: this.name,
        status: "success",
        output: {
          stub: true,
          prompt,
          negativePrompt,
          parameters,
          message:
            "Replicate provider is a stub. Replace this with a real replicate.run() call.",
        },
      };
    } catch (err) {
      return {
        provider: this.name,
        status: "error",
        error: err instanceof Error ? err.message : String(err),
      };
    }
  }
}

// ---------------------------------------------------------------------------
// Registry
// ---------------------------------------------------------------------------

/**
 * Ordered list of all registered providers (highest priority first).
 * Add new providers here; the order determines selection precedence in
 * `generateWithBestProvider`.
 */
const ALL_PROVIDERS: GenerationProvider[] = [
  new OpenAIProvider(),
  new ReplicateProvider(),
  new PromptOnlyProvider(), // always-available fallback — keep last
];

/**
 * Returns only the providers that have their required credentials available
 * in the current environment.
 */
export function getAvailableProviders(): GenerationProvider[] {
  return ALL_PROVIDERS.filter((p) => p.isAvailable());
}

/**
 * Attempts generation using the highest-priority available provider.
 *
 * Falls through providers in priority order until one succeeds. If all
 * attempts fail, returns the last error result. Because PromptOnlyProvider
 * is always available and always succeeds, callers can rely on this function
 * never returning an unresolvable failure as long as the registry is intact.
 *
 * @param prompt         The final composed positive prompt.
 * @param negativePrompt The composed negative prompt.
 * @param parameters     Optional provider-specific parameters (model, size, etc.)
 */
export async function generateWithBestProvider(
  prompt: string,
  negativePrompt: string,
  parameters?: Record<string, unknown>
): Promise<ProviderResult> {
  const available = getAvailableProviders();

  if (available.length === 0) {
    // Should never happen because PromptOnlyProvider is always available,
    // but guard defensively.
    return {
      provider: "none",
      status: "error",
      error: "No generation providers are available. Check environment variables.",
    };
  }

  let lastResult: ProviderResult | null = null;

  for (const provider of available) {
    const result = await provider.generate(prompt, negativePrompt, parameters);

    if (result.status === "success") {
      return result;
    }

    // Log the failure and try the next provider
    console.warn(
      `[GenerationRegistry] Provider "${provider.name}" failed: ${result.error ?? "unknown error"}. Trying next provider.`
    );

    lastResult = result;
  }

  // All providers failed — return the last error
  return (
    lastResult ?? {
      provider: "unknown",
      status: "error",
      error: "All providers failed without producing a result.",
    }
  );
}

// Re-export concrete classes for consumers that need explicit instantiation
export { PromptOnlyProvider, OpenAIProvider, ReplicateProvider };
