"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { DimensionBar } from "@/components/profile/DimensionBar";
import { TagCloud } from "@/components/profile/TagCloud";
import { useSession } from "@/hooks/useSession";
import { formatDate } from "@/lib/utils";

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
  // API returns dimensions as Record<string, DimensionScore>
  dimensions: Record<string, DimensionScore>;
  topTags: string[];
  tagScores: Record<string, number>;
  positivePrompt: string;
  negativePrompt: string;
}

function ProfileSkeleton() {
  return (
    <div className="animate-pulse space-y-6">
      <div className="h-8 bg-stone-200 rounded-md w-1/3" />
      <div className="h-4 bg-stone-200 rounded-md w-full" />
      <div className="h-4 bg-stone-200 rounded-md w-5/6" />
      <div className="mt-6 space-y-4">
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

export default function ProfilePage() {
  const router = useRouter();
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
        const data = await res.json();
        setProfile(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load profile");
      } finally {
        setIsLoading(false);
      }
    }

    loadProfile();
  }, [userId, sessionLoading]);

  const handleRetakeQuiz = () => {
    // Clear any stored session quiz state
    if (typeof window !== "undefined") {
      // Clear quiz-specific storage keys if any
      Object.keys(localStorage)
        .filter((k) => k.startsWith("quiz_"))
        .forEach((k) => localStorage.removeItem(k));
    }
    router.push("/quiz");
  };

  const loading = sessionLoading || isLoading;

  // Convert dimensions Record to sorted array for rendering
  const dimensionList = profile
    ? Object.values(profile.dimensions).sort((a, b) =>
        a.dimension.localeCompare(b.dimension)
      )
    : [];

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-start justify-between mb-10 gap-4">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
            Style Profile
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-stone-900">
            My Aesthetic Profile
          </h1>
        </div>
        <Button variant="secondary" size="sm" onClick={handleRetakeQuiz}>
          Retake Quiz
        </Button>
      </div>

      {loading && <ProfileSkeleton />}

      {error && (
        <Card className="p-6 text-center">
          <p className="text-stone-500">{error}</p>
        </Card>
      )}

      {!loading && !error && !profile && (
        <Card className="p-8 text-center">
          <p className="text-stone-900 font-medium mb-2">No profile yet</p>
          <p className="text-stone-500 text-sm mb-6">
            Take the aesthetic quiz to generate your personal style profile.
          </p>
          <Link href="/quiz">
            <Button variant="primary">Take the Quiz</Button>
          </Link>
        </Card>
      )}

      {!loading && !error && profile && (
        <div className="space-y-8">
          {/* Profile meta */}
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant="default">Version {profile.version}</Badge>
            {profile.createdAt && (
              <span className="text-xs text-stone-400">
                Generated {formatDate(profile.createdAt)}
              </span>
            )}
          </div>

          {/* Summary */}
          <Card className="p-6">
            <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-3">
              Summary
            </h2>
            <p className="text-stone-600 italic leading-relaxed">
              {profile.summary}
            </p>
          </Card>

          {/* Dimension bars */}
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

          {/* Top tags */}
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

          {/* Prompts */}
          {(profile.positivePrompt || profile.negativePrompt) && (
            <Card className="p-6">
              <h2 className="text-xs uppercase tracking-widest text-stone-400 mb-5">
                Generated Prompts
              </h2>
              <div className="space-y-4">
                {profile.positivePrompt && (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-medium text-stone-500">
                        Positive
                      </span>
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
                      <span className="text-xs font-medium text-stone-500">
                        Negative
                      </span>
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

          {/* Actions */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <Link href="/generate">
              <Button variant="primary" size="lg">
                Generate Something
              </Button>
            </Link>
            <Button variant="secondary" size="lg" onClick={handleRetakeQuiz}>
              Retake Quiz
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
