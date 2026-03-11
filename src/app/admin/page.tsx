"use client";

import { useState, useEffect, useCallback } from "react";

interface QuestionOption {
  id: string;
  label: string;
  tags: string[];
}

interface AdminQuestion {
  questionId: string;
  dimension: string;
  prompt: string;
  type: string;
  sourcePath: string;
  options: QuestionOption[];
  imageUrls: Record<string, string>;
}

interface AdminResponse {
  questions: AdminQuestion[];
  errors: Array<{ path: string; error: string }>;
  stats: {
    totalScanned: number;
    validCount: number;
    errorCount: number;
  };
}

function TagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap gap-1 mt-1">
      {tags.map((tag) => (
        <span
          key={tag}
          className="inline-block text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded font-mono"
        >
          {tag}
        </span>
      ))}
    </div>
  );
}

function QuestionRow({ q }: { q: AdminQuestion }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border border-stone-200 rounded-lg overflow-hidden">
      <button
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-center justify-between px-4 py-3 bg-white hover:bg-stone-50 transition-colors text-left"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-semibold text-stone-800">
            {q.questionId}
          </span>
          <span className="text-xs bg-stone-100 text-stone-600 px-2 py-0.5 rounded">
            {q.dimension}
          </span>
          <span className="text-xs text-stone-500 italic">{q.type}</span>
        </div>
        <span className="text-stone-400 text-sm">{expanded ? "▲" : "▼"}</span>
      </button>

      {expanded && (
        <div className="border-t border-stone-100 px-4 py-4 bg-stone-50 space-y-4">
          <div>
            <p className="text-xs text-stone-500 uppercase tracking-wide mb-1">
              Prompt
            </p>
            <p className="text-sm text-stone-700">{q.prompt}</p>
          </div>

          <div>
            <p className="text-xs text-stone-500 uppercase tracking-wide mb-1">
              Source Path
            </p>
            <code className="text-xs text-stone-600 bg-white border border-stone-200 px-2 py-1 rounded">
              {q.sourcePath}
            </code>
          </div>

          <div>
            <p className="text-xs text-stone-500 uppercase tracking-wide mb-2">
              Options ({q.options.length})
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {q.options.map((opt) => (
                <div
                  key={opt.id}
                  className="bg-white border border-stone-200 rounded-lg p-3"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="font-mono text-xs font-bold text-stone-800 bg-stone-100 px-2 py-0.5 rounded">
                      {opt.id}
                    </span>
                    <span className="text-sm text-stone-600">{opt.label}</span>
                  </div>

                  {q.imageUrls[opt.id] && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={q.imageUrls[opt.id]}
                      alt={opt.label}
                      className="w-full aspect-video object-cover rounded mb-2 bg-stone-100"
                    />
                  )}

                  <TagList tags={opt.tags} />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [data, setData] = useState<AdminResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/admin/questions");
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const json = await res.json() as AdminResponse;
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  return (
    <div className="max-w-5xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-semibold text-stone-900">
            Admin / Debug
          </h1>
          <p className="text-sm text-stone-500 mt-1">
            Question bank inspector — scan results and metadata preview
          </p>
        </div>
        <button
          onClick={loadData}
          disabled={isLoading}
          className="text-sm px-4 py-2 bg-stone-800 text-white rounded-lg hover:bg-stone-700 disabled:opacity-50 transition-colors"
        >
          {isLoading ? "Reloading…" : "↺ Reload"}
        </button>
      </div>

      {/* Loading */}
      {isLoading && (
        <div className="text-stone-400 text-sm animate-pulse">
          Loading question bank…
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3 text-red-700 text-sm mb-6">
          {error}
        </div>
      )}

      {data && (
        <>
          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { label: "Total Scanned", value: data.stats.totalScanned },
              {
                label: "Valid Questions",
                value: data.stats.validCount,
                green: true,
              },
              {
                label: "Errors",
                value: data.stats.errorCount,
                red: data.stats.errorCount > 0,
              },
            ].map(({ label, value, green, red }) => (
              <div
                key={label}
                className="bg-white border border-stone-200 rounded-xl px-5 py-4"
              >
                <p className="text-xs text-stone-500 uppercase tracking-wide mb-1">
                  {label}
                </p>
                <p
                  className={`text-3xl font-semibold ${green ? "text-emerald-600" : red ? "text-red-600" : "text-stone-900"}`}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>

          {/* Validation Errors */}
          {data.errors.length > 0 && (
            <div className="mb-8">
              <h2 className="text-sm font-semibold text-red-700 uppercase tracking-wide mb-3">
                Validation Errors
              </h2>
              <div className="space-y-2">
                {data.errors.map((err, i) => (
                  <div
                    key={i}
                    className="bg-red-50 border border-red-100 rounded-lg px-4 py-3"
                  >
                    <code className="text-xs text-red-600 font-mono block">
                      {err.path}
                    </code>
                    <p className="text-xs text-red-700 mt-1">{err.error}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Question List */}
          <div>
            <h2 className="text-sm font-semibold text-stone-600 uppercase tracking-wide mb-3">
              Loaded Questions ({data.questions.length})
            </h2>
            {data.questions.length === 0 ? (
              <div className="text-stone-400 text-sm py-8 text-center">
                No valid questions found. Check your{" "}
                <code className="font-mono">question_bank/sets/</code> folder.
              </div>
            ) : (
              <div className="space-y-2">
                {data.questions.map((q) => (
                  <QuestionRow key={q.questionId} q={q} />
                ))}
              </div>
            )}
          </div>

          {/* How to add questions */}
          <div className="mt-12 bg-stone-50 border border-stone-200 rounded-xl px-6 py-5">
            <h3 className="text-sm font-semibold text-stone-700 mb-2">
              How to add questions
            </h3>
            <ol className="text-sm text-stone-600 space-y-1 list-decimal list-inside">
              <li>
                Create a new folder in{" "}
                <code className="font-mono text-xs bg-stone-200 px-1 rounded">
                  question_bank/sets/qXXX/
                </code>
              </li>
              <li>
                Add a{" "}
                <code className="font-mono text-xs bg-stone-200 px-1 rounded">
                  metadata.json
                </code>{" "}
                following the schema
              </li>
              <li>Drop your image files alongside the metadata</li>
              <li>Click Reload above — the app picks it up automatically</li>
            </ol>
          </div>
        </>
      )}
    </div>
  );
}
