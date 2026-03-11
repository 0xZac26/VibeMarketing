"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { useSession } from "@/hooks/useSession";

type GenerationMode = "image" | "video" | "concept" | "prompt_only";

interface GenerationOutput {
  styleSummary: string;
  finalPrompt: string;
  negativePrompt: string;
  jsonContext?: Record<string, unknown>;
}

interface ProfileSummary {
  summary: string;
  topTags: string[];
}

const modeOptions: { value: GenerationMode; label: string; description: string }[] = [
  { value: "image", label: "Image", description: "Prompt for still images" },
  { value: "video", label: "Video", description: "Prompt for video generation" },
  { value: "concept", label: "Concept", description: "Creative concept brief" },
  { value: "prompt_only", label: "Prompt Only", description: "Raw styled prompt" },
];

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard not available
    }
  };

  return (
    <button
      onClick={handleCopy}
      className="text-xs text-stone-400 hover:text-stone-700 transition-colors"
      aria-label="Copy to clipboard"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function GeneratePage() {
  const { userId, isLoading: sessionLoading } = useSession();
  const [userPrompt, setUserPrompt] = useState("");
  const [mode, setMode] = useState<GenerationMode>("image");
  const [isGenerating, setIsGenerating] = useState(false);
  const [result, setResult] = useState<GenerationOutput | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [profileSummary, setProfileSummary] = useState<ProfileSummary | null>(null);

  // Load profile summary for info bar
  useEffect(() => {
    if (sessionLoading || !userId) return;

    async function loadProfileSummary() {
      try {
        const res = await fetch(`/api/profile?userId=${encodeURIComponent(userId!)}`);
        if (!res.ok) return;
        const data = await res.json();
        setProfileSummary({
          summary: data.summary ?? "",
          topTags: data.topTags ?? [],
        });
      } catch {
        // Non-critical
      }
    }

    loadProfileSummary();
  }, [userId, sessionLoading]);

  const handleGenerate = async () => {
    if (!userPrompt.trim()) return;

    try {
      setIsGenerating(true);
      setError(null);
      setResult(null);

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId, userPrompt: userPrompt.trim(), mode }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(
          (body as { error?: string }).error ?? `Generation failed: ${res.status}`
        );
      }

      const data = await res.json() as { result: GenerationOutput };
      setResult(data.result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Generation failed");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      void handleGenerate();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
          Generate
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-stone-900">
          Create with Your Style
        </h1>
      </div>

      {/* Profile info bar */}
      {profileSummary && (
        <div className="bg-stone-100 border border-stone-200 rounded-lg px-4 py-3 mb-8 flex flex-col sm:flex-row sm:items-center gap-2">
          <span className="text-xs text-stone-500 font-medium shrink-0">
            Your style:
          </span>
          <p className="text-xs text-stone-600 line-clamp-1 flex-1">
            {profileSummary.summary}
          </p>
          {profileSummary.topTags.slice(0, 4).map((tag) => (
            <Badge key={tag} variant="default" className="shrink-0">
              {tag}
            </Badge>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        {/* Left panel: Input form */}
        <div className="space-y-5">
          <Card className="p-6">
            <h2 className="text-sm font-medium text-stone-700 mb-4">
              What would you like to create?
            </h2>

            {/* Textarea */}
            <textarea
              value={userPrompt}
              onChange={(e) => setUserPrompt(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Describe what you want to create... (⌘ + Enter to generate)"
              rows={5}
              className="w-full resize-none rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-400 focus:border-transparent transition-shadow"
            />

            {/* Mode selector */}
            <div className="mt-4">
              <p className="text-xs text-stone-500 mb-2 font-medium uppercase tracking-wide">
                Output type
              </p>
              <div className="grid grid-cols-2 gap-2">
                {modeOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setMode(opt.value)}
                    className={[
                      "text-left px-3 py-2.5 rounded-lg border text-xs transition-all duration-150",
                      mode === opt.value
                        ? "bg-stone-800 text-white border-stone-800"
                        : "bg-white text-stone-600 border-stone-200 hover:border-stone-400 hover:text-stone-800",
                    ].join(" ")}
                  >
                    <span className="font-medium block">{opt.label}</span>
                    <span
                      className={
                        mode === opt.value ? "text-stone-300" : "text-stone-400"
                      }
                    >
                      {opt.description}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Generate button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full mt-5"
              isLoading={isGenerating}
              disabled={!userPrompt.trim() || sessionLoading}
              onClick={handleGenerate}
            >
              {isGenerating ? "Generating…" : "Generate"}
            </Button>

            {error && (
              <p className="mt-3 text-sm text-rose-600 text-center">{error}</p>
            )}
          </Card>
        </div>

        {/* Right panel: Results */}
        <div>
          {!result ? (
            <Card className="p-8 text-center min-h-[300px] flex flex-col items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-stone-100 flex items-center justify-center mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={1.5}
                  stroke="currentColor"
                  className="w-5 h-5 text-stone-400"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
                  />
                </svg>
              </div>
              <p className="text-stone-400 text-sm">
                Your generated prompts will appear here
              </p>
              <p className="text-stone-300 text-xs mt-1">
                Enter a description and click Generate
              </p>
            </Card>
          ) : (
            <div className="space-y-4">
              {/* Style summary */}
              {result.styleSummary && (
                <Card className="p-5">
                  <h3 className="text-xs uppercase tracking-widest text-stone-400 mb-2">
                    Style Summary
                  </h3>
                  <p className="text-sm text-stone-600 italic leading-relaxed">
                    {result.styleSummary}
                  </p>
                </Card>
              )}

              {/* Final prompt */}
              {result.finalPrompt && (
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs uppercase tracking-widest text-stone-400">
                      Prompt
                    </h3>
                    <CopyButton text={result.finalPrompt} />
                  </div>
                  <pre className="text-xs text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-4 whitespace-pre-wrap font-mono leading-relaxed">
                    {result.finalPrompt}
                  </pre>
                </Card>
              )}

              {/* Negative prompt */}
              {result.negativePrompt && (
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs uppercase tracking-widest text-stone-400">
                      Negative Prompt
                    </h3>
                    <CopyButton text={result.negativePrompt} />
                  </div>
                  <pre className="text-xs text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-4 whitespace-pre-wrap font-mono leading-relaxed">
                    {result.negativePrompt}
                  </pre>
                </Card>
              )}

              {/* JSON context */}
              {result.jsonContext && (
                <Card className="p-5">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-xs uppercase tracking-widest text-stone-400">
                      Context (JSON)
                    </h3>
                    <CopyButton
                      text={JSON.stringify(result.jsonContext, null, 2)}
                    />
                  </div>
                  <pre className="text-xs text-stone-600 bg-stone-50 border border-stone-200 rounded-lg p-4 whitespace-pre-wrap font-mono leading-relaxed overflow-auto max-h-64">
                    {JSON.stringify(result.jsonContext, null, 2)}
                  </pre>
                </Card>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
