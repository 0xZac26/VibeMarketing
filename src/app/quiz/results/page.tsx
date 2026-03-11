"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DimensionBar } from "@/components/profile/DimensionBar";
import { TagCloud } from "@/components/profile/TagCloud";
import { useSession } from "@/hooks/useSession";

interface DimensionScore {
  dimension: string;
  score: number;
  label: string;        // high-end label
  oppositLabel: string; // low-end label
}

interface AestheticProfile {
  id: string;
  userId: string;
  version: number;
  createdAt: string;
  summary: string;
  dimensions: Record<string, DimensionScore>;
  topTags: string[];
  tagScores: Record<string, number>;
  positivePrompt: string;
  negativePrompt: string;
}

function ResultsSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 bg-stone-200 rounded-md w-1/2 mx-auto" />
      <div className="h-4 bg-stone-200 rounded-md w-3/4 mx-auto" />
      <div className="h-4 bg-stone-200 rounded-md w-2/3 mx-auto" />
      <div className="mt-8 space-y-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-8 bg-stone-200 rounded-md" />
        ))}
      </div>
    </div>
  );
}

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
      className="text-xs text-stone-400 hover:text-stone-700 transition-colors shrink-0"
      aria-label="Copy to clipboard"
    >
      {copied ? "Copied!" : "Copy"}
    </button>
  );
}

export default function QuizResultsPage() {
  const { userId, isLoading: sessionLoading } = useSession();
  const [profile, setProfile] = useState<AestheticProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (sessionLoading || !userId) return;

    async function loadProfile() {
      try {
        setIsLoading(true);
        const res = await fetch(`/api/profile?userId=${encodeURIComponent(userId!)}`);
        if (res.status === 404) {
          setProfile(null);
          return;
        }
        if (!res.ok) throw new Error(`Failed to load profile: ${res.status}`);
        const data = await res.json() as AestheticProfile;
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile");
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [userId, sessionLoading]);

  const loading = sessionLoading || isLoading;

  const dimensionList = profile
    ? Object.values(profile.dimensions).sort((a, b) =>
        a.dimension.localeCompare(b.dimension)
      )
    : [];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      <div className="text-center mb-10">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-3">
          Quiz Complete
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold text-stone-900 mb-3">
          Your Aesthetic Profile
        </h1>
        <p className="text-stone-500 text-sm">
          Here&apos;s what your choices reveal about your visual taste.
        </p>
      </div>

      {loading && <ResultsSkeleton />}

      {error && (
        <Card className="p-6 text-center">
          <p className="text-stone-500">{error}</p>
        </Card>
      )}

      {!loading && !error && !profile && (
        <Card className="p-8 text-center">
          <p className="text-stone-500 mb-4">
            Your profile is still being generated. Please check back in a moment.
          </p>
          <Link href="/profile">
            <Button variant="secondary">View Profile Page</Button>
          </Link>
        </Card>
      )}

      {!loading && !error && profile && (
        <div className="space-y-8">
          <Card className="p-6">
            <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-3">
              Summary
            </h2>
            <p className="text-stone-600 italic leading-relaxed">
              {profile.summary}
            </p>
          </Card>

          {dimensionList.length > 0 && (
            <Card className="p-6">
              <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-6">
                Aesthetic Dimensions
              </h2>
              <div className="space-y-6">
                {dimensionList.map((dim) => (
                  <DimensionBar
                    key={dim.dimension}
                    dimension={dim.dimension}
                    score={dim.score}
                    lowLabel={dim.oppositLabel}
                    highLabel={dim.label}
                  />
                ))}
              </div>
            </Card>
          )}

          {profile.topTags && profile.topTags.length > 0 && (
            <Card className="p-6">
              <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-4">
                Your Top Tags
              </h2>
              {profile.tagScores ? (
                <TagCloud
                  tags={profile.topTags.slice(0, 8)}
                  tagScores={profile.tagScores}
                  maxTags={8}
                />
              ) : (
                <div className="flex flex-wrap gap-2">
                  {profile.topTags.slice(0, 8).map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              )}
            </Card>
          )}

          {(profile.positivePrompt || profile.negativePrompt) && (
            <Card className="p-6">
              <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-5">
                Generation Prompts
              </h2>
              <div className="space-y-4">
                {profile.positivePrompt && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-stone-500">Positive</span>
                      <CopyButton text={profile.positivePrompt} />
                    </div>
                    <pre className="text-xs text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-4 whitespace-pre-wrap font-mono leading-relaxed">
                      {profile.positivePrompt}
                    </pre>
                  </div>
                )}
                {profile.negativePrompt && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-stone-500">Negative</span>
                      <CopyButton text={profile.negativePrompt} />
                    </div>
                    <pre className="text-xs text-stone-700 bg-stone-50 border border-stone-200 rounded-lg p-4 whitespace-pre-wrap font-mono leading-relaxed">
                      {profile.negativePrompt}
                    </pre>
                  </div>
                )}
              </div>
            </Card>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link href="/generate">
              <Button variant="primary" size="lg">
                Generate Something
              </Button>
            </Link>
            <Link href="/quiz">
              <Button variant="secondary" size="lg">
                Retake Quiz
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
