import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: () => void;
}

export function Card({ children, className, hover = false, onClick }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={twMerge(
        clsx(
          "bg-white border border-stone-200 rounded-xl",
          hover &&
            "transition-all duration-200 hover:border-stone-300 hover:shadow-sm cursor-pointer",
          onClick && "cursor-pointer",
          className
        )
      )}
    >
      {children}
    </div>
  );
}
