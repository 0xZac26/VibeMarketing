"use client";

import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { useSession } from "@/hooks/useSession";

interface QuestionOption {
  id: string;
  label: string;
  tags: string[];
  imageUrl: string;
}

interface Question {
  id: string;
  questionId: string;
  dimension: string;
  prompt: string;
  options: QuestionOption[];
}

function QuizSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-2 bg-stone-200 rounded-full mb-8" />
      <div className="h-6 bg-stone-200 rounded-md w-2/3 mx-auto mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="aspect-[4/3] bg-stone-200 rounded-xl" />
        <div className="aspect-[4/3] bg-stone-200 rounded-xl" />
      </div>
    </div>
  );
}

export default function QuizPage() {
  const router = useRouter();
  const { userId, sessionId, isLoading: sessionLoading } = useSession();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [responses, setResponses] = useState<Map<string, string>>(new Map());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [isLoadingQuestions, setIsLoadingQuestions] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Load questions on mount
  useEffect(() => {
    async function loadQuestions() {
      try {
        setIsLoadingQuestions(true);
        const res = await fetch("/api/questions");
        if (!res.ok) throw new Error(`Failed to load questions: ${res.status}`);
        const data = await res.json();
        // Attach imageUrl to each option
        const qs: Question[] = (Array.isArray(data) ? data : data.questions ?? []).map(
          (q: Question) => ({
            ...q,
            options: q.options.map((opt) => ({
              ...opt,
              imageUrl:
                opt.imageUrl || `/api/questions/${q.questionId}/images/${opt.id}`,
            })),
          })
        );
        setQuestions(qs);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load questions");
      } finally {
        setIsLoadingQuestions(false);
      }
    }

    loadQuestions();
  }, []);

  const handleSelect = useCallback(
    async (optionId: string) => {
      if (!questions.length) return;
      const question = questions[currentIndex];
      if (!question) return;

      // Optimistically record response
      setResponses((prev) => new Map(prev).set(question.questionId, optionId));

      // Save response to API (fire-and-forget; don't block UX)
      if (sessionId) {
        fetch("/api/quiz/responses", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            sessionId,
            userId,
            questionId: question.questionId,
            selectedOptionId: optionId,
            dimension: question.dimension,
          }),
        }).catch(() => {
          // Non-blocking — ignore individual save failures
        });
      }

      // Auto-advance after 300 ms
      const isLast = currentIndex === questions.length - 1;
      setTimeout(async () => {
        if (isLast) {
          // Complete quiz
          try {
            setIsSubmitting(true);
            setIsComplete(true);
            const finalResponses = new Map(responses).set(
              question.questionId,
              optionId
            );
            await fetch("/api/quiz/complete", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                sessionId,
                userId,
                responses: Object.fromEntries(finalResponses),
              }),
            });
          } catch {
            // Best-effort
          } finally {
            setIsSubmitting(false);
            router.push("/quiz/results");
          }
        } else {
          setCurrentIndex((i) => i + 1);
        }
      }, 300);
    },
    [questions, currentIndex, responses, sessionId, userId, router]
  );

  const isLoading = sessionLoading || isLoadingQuestions;
  const currentQuestion = questions[currentIndex];
  const selectedOption = currentQuestion
    ? responses.get(currentQuestion.questionId)
    : undefined;

  if (error) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="text-stone-500 mb-4">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="text-sm text-stone-700 underline underline-offset-2"
        >
          Try again
        </button>
      </div>
    );
  }

  if (isComplete) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-24 text-center">
        <p className="text-stone-500">
          {isSubmitting ? "Saving your results…" : "Redirecting…"}
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-12">
      {/* Progress */}
      {!isLoading && questions.length > 0 && (
        <ProgressBar
          current={currentIndex + 1}
          total={questions.length}
          className="mb-10"
        />
      )}

      {/* Question */}
      {isLoading ? (
        <QuizSkeleton />
      ) : !currentQuestion ? (
        <p className="text-center text-stone-400 py-12">No questions found.</p>
      ) : (
        <QuestionCard
          question={currentQuestion}
          onSelect={handleSelect}
          selectedOption={selectedOption}
          isLoading={isSubmitting}
        />
      )}
    </div>
  );
}
