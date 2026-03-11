"use client";

import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";

const features = [
  {
    title: "Take the Quiz",
    description:
      "Answer a series of visual questions — choose between two images at a time. No text forms, no lengthy surveys.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.879 7.519c1.171-1.025 3.071-1.025 4.242 0 1.172 1.025 1.172 2.687 0 3.712-.203.179-.43.326-.67.442-.745.361-1.45.999-1.45 1.827v.75M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9 5.25h.008v.008H12v-.008z"
        />
      </svg>
    ),
    href: "/quiz",
    linkLabel: "Start Quiz",
  },
  {
    title: "Your Style Profile",
    description:
      "We analyze your choices across aesthetic dimensions and surface your top visual tags and style fingerprint.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
        />
      </svg>
    ),
    href: "/profile",
    linkLabel: "View Profile",
  },
  {
    title: "Generate Prompts",
    description:
      "Turn your aesthetic profile into precise AI image and video generation prompts — automatically styled to your taste.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.5}
        stroke="currentColor"
        className="w-5 h-5"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"
        />
      </svg>
    ),
    href: "/generate",
    linkLabel: "Try Generator",
  },
];

export default function HomePage() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      {/* Hero */}
      <section className="py-24 sm:py-32 text-center">
        <p className="text-xs uppercase tracking-widest text-stone-400 mb-6">
          Aesthetic Agent
        </p>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold text-stone-900 tracking-tight leading-tight mb-6">
          Discover Your Visual Taste
        </h1>
        <p className="text-lg sm:text-xl text-stone-500 max-w-xl mx-auto mb-10 leading-relaxed">
          Take a short aesthetic quiz. We&apos;ll build your personal style
          profile and help you generate content that feels unmistakably
          <em> you</em>.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link href="/quiz">
            <Button variant="primary" size="lg">
              Start Quiz
            </Button>
          </Link>
          <Link href="/profile">
            <Button variant="secondary" size="lg">
              View My Profile
            </Button>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="border-t border-stone-200" />

      {/* Feature cards */}
      <section className="py-20">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-semibold text-stone-900 mb-3">
            How it works
          </h2>
          <p className="text-stone-500 max-w-md mx-auto text-sm">
            Three steps from zero to a fully-personalized creative toolkit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card key={feature.title} className="p-6" hover>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-lg bg-stone-100 flex items-center justify-center text-stone-600 flex-shrink-0">
                  {feature.icon}
                </div>
                <span className="text-xs text-stone-400 font-medium tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className="text-base font-semibold text-stone-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-stone-500 leading-relaxed mb-5">
                {feature.description}
              </p>
              <Link href={feature.href}>
                <Button variant="ghost" size="sm" className="px-0 hover:px-2">
                  {feature.linkLabel} &rarr;
                </Button>
              </Link>
            </Card>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 border-t border-stone-200 text-center">
        <h2 className="text-2xl font-semibold text-stone-900 mb-4">
          Ready to find your aesthetic?
        </h2>
        <p className="text-stone-500 mb-8 max-w-sm mx-auto text-sm">
          The quiz takes about 2 minutes. No account required.
        </p>
        <Link href="/quiz">
          <Button variant="primary" size="lg">
            Take the Quiz
          </Button>
        </Link>
      </section>
    </div>
  );
}
