"use client";

import { useEffect, useCallback } from "react";
import Image from "next/image";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

interface QuestionOption {
  id: string;
  label: string;
  imageUrl: string;
  tags: string[];
}

interface Question {
  id: string;
  questionId: string;
  prompt: string;
  dimension: string;
  options: QuestionOption[];
}

interface QuestionCardProps {
  question: Question;
  onSelect: (optionId: string) => void;
  selectedOption?: string;
  isLoading?: boolean;
}

function CheckIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      className="w-5 h-5"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.14-.094l3.75-5.25z"
        clipRule="evenodd"
      />
    </svg>
  );
}

interface OptionCardProps {
  option: QuestionOption;
  isSelected: boolean;
  isDisabled: boolean;
  keyHint: string;
  onSelect: () => void;
}

function OptionCard({
  option,
  isSelected,
  isDisabled,
  keyHint,
  onSelect,
}: OptionCardProps) {
  return (
    <button
      onClick={onSelect}
      disabled={isDisabled}
      aria-pressed={isSelected}
      aria-label={`Option ${keyHint}: ${option.label}`}
      className={twMerge(
        clsx(
          "group relative w-full rounded-xl overflow-hidden border-2 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-stone-400 focus-visible:ring-offset-2",
          "bg-white text-left",
          isSelected
            ? "border-stone-800 shadow-md"
            : "border-stone-200 hover:border-stone-400 hover:shadow-sm",
          isDisabled && !isSelected && "opacity-60 cursor-not-allowed",
          !isDisabled && "cursor-pointer"
        )
      )}
    >
      {/* Image container */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-stone-100">
        <Image
          src={option.imageUrl}
          alt={option.label}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className={clsx(
            "object-cover transition-transform duration-300",
            !isDisabled && "group-hover:scale-105"
          )}
        />

        {/* Selected overlay */}
        {isSelected && (
          <div className="absolute inset-0 bg-stone-900/20 flex items-center justify-center">
            <div className="bg-white text-stone-800 rounded-full p-1 shadow-lg">
              <CheckIcon />
            </div>
          </div>
        )}

        {/* Key hint badge */}
        <div
          className={clsx(
            "absolute top-3 left-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-200",
            isSelected
              ? "bg-stone-800 text-white"
              : "bg-white/80 text-stone-600 backdrop-blur-sm"
          )}
          aria-hidden="true"
        >
          {keyHint}
        </div>
      </div>

      {/* Label */}
      <div className="px-4 py-3">
        <p
          className={clsx(
            "text-sm font-medium transition-colors duration-150",
            isSelected ? "text-stone-900" : "text-stone-600 group-hover:text-stone-800"
          )}
        >
          {option.label}
        </p>
      </div>
    </button>
  );
}

export function QuestionCard({
  question,
  onSelect,
  selectedOption,
  isLoading = false,
}: QuestionCardProps) {
  const options = question.options.slice(0, 2);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (isLoading || selectedOption) return;

      const key = e.key.toLowerCase();
      if ((key === "1" || key === "a") && options[0]) {
        onSelect(options[0].id);
      } else if ((key === "2" || key === "b") && options[1]) {
        onSelect(options[1].id);
      }
    },
    [isLoading, selectedOption, options, onSelect]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <div className="w-full">
      {/* Prompt */}
      <div className="mb-6 text-center">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-2">
          {question.dimension.replace(/_/g, " ")}
        </p>
        <h2 className="text-xl sm:text-2xl font-semibold text-stone-900 leading-snug">
          {question.prompt}
        </h2>
      </div>

      {/* Options grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {options.map((option, index) => {
          const keyHint = index === 0 ? "A" : "B";
          return (
            <OptionCard
              key={option.id}
              option={option}
              isSelected={selectedOption === option.id}
              isDisabled={isLoading || (!!selectedOption && selectedOption !== option.id)}
              keyHint={keyHint}
              onSelect={() => onSelect(option.id)}
            />
          );
        })}
      </div>

      {/* Keyboard hint */}
      {!selectedOption && !isLoading && (
        <p className="mt-4 text-center text-xs text-stone-400">
          Press{" "}
          <kbd className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-stone-500">
            A
          </kbd>{" "}
          or{" "}
          <kbd className="font-mono bg-stone-100 px-1.5 py-0.5 rounded text-stone-500">
            B
          </kbd>{" "}
          to select
        </p>
      )}

      {/* Loading state */}
      {isLoading && (
        <div className="mt-4 flex justify-center">
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <svg
              className="animate-spin h-3 w-3"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
              />
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
              />
            </svg>
            Loading next question…
          </div>
        </div>
      )}
    </div>
  );
}
