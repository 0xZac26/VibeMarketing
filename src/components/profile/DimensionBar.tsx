interface DimensionBarProps {
  dimension: string;
  score: number;
  lowLabel: string;
  highLabel: string;
  className?: string;
}

export function DimensionBar({
  dimension,
  score,
  lowLabel,
  highLabel,
  className,
}: DimensionBarProps) {
  // Clamp score between 0 and 1
  const clamped = Math.max(0, Math.min(1, score));
  const percentage = clamped * 100;

  return (
    <div className={className}>
      {/* Dimension label */}
      <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
        {dimension.replace(/_/g, " ")}
      </p>

      {/* Bar track */}
      <div
        className="relative h-1.5 bg-stone-100 rounded-full overflow-hidden"
        role="meter"
        aria-valuenow={Math.round(percentage)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${dimension}: ${Math.round(percentage)}% toward ${highLabel}`}
      >
        <div
          className="absolute left-0 top-0 h-full bg-stone-800 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${percentage}%` }}
        />
        {/* Marker dot */}
        <div
          className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-3 h-3 bg-stone-800 rounded-full border-2 border-white shadow-sm transition-all duration-700 ease-out"
          style={{ left: `${percentage}%` }}
          aria-hidden="true"
        />
      </div>

      {/* End labels */}
      <div className="flex justify-between mt-2">
        <span className="text-xs text-stone-400">{lowLabel}</span>
        <span className="text-xs text-stone-400">{highLabel}</span>
      </div>
    </div>
  );
}
