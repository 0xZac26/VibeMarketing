import { clsx } from "clsx";

interface TagCloudProps {
  tags: string[];
  tagScores: Record<string, number>;
  maxTags?: number;
  className?: string;
}

function getTagSize(score: number, minScore: number, maxScore: number) {
  if (maxScore === minScore) return "md";
  const normalized = (score - minScore) / (maxScore - minScore);
  if (normalized >= 0.75) return "xl";
  if (normalized >= 0.5) return "lg";
  if (normalized >= 0.25) return "md";
  return "sm";
}

const sizeClasses = {
  xl: "text-sm px-3.5 py-1.5 font-semibold bg-stone-800 text-white border-stone-800",
  lg: "text-sm px-3 py-1 font-medium bg-stone-200 text-stone-800 border-stone-200",
  md: "text-xs px-2.5 py-1 font-medium bg-stone-100 text-stone-600 border-stone-200",
  sm: "text-xs px-2 py-0.5 font-normal bg-stone-50 text-stone-400 border-stone-100",
};

export function TagCloud({
  tags,
  tagScores,
  maxTags = 10,
  className,
}: TagCloudProps) {
  // Filter to tags that have scores, then sort descending by score
  const scoredTags = tags
    .filter((tag) => tagScores[tag] !== undefined)
    .sort((a, b) => (tagScores[b] ?? 0) - (tagScores[a] ?? 0))
    .slice(0, maxTags);

  if (scoredTags.length === 0) {
    return (
      <p className="text-sm text-stone-400 italic">No tags yet.</p>
    );
  }

  const scores = scoredTags.map((t) => tagScores[t] ?? 0);
  const minScore = Math.min(...scores);
  const maxScore = Math.max(...scores);

  return (
    <div className={clsx("flex flex-wrap gap-2", className)}>
      {scoredTags.map((tag) => {
        const score = tagScores[tag] ?? 0;
        const size = getTagSize(score, minScore, maxScore);
        return (
          <span
            key={tag}
            className={clsx(
              "inline-flex items-center rounded-full border transition-colors duration-150",
              sizeClasses[size]
            )}
            title={`Score: ${(score * 100).toFixed(0)}%`}
          >
            {tag}
          </span>
        );
      })}
    </div>
  );
}
