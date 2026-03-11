import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aesthetic Agent",
  description: "Discover your visual taste",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-stone-50 text-stone-900 min-h-screen flex flex-col">
        {/* Navigation */}
        <nav className="bg-white border-b border-stone-200 sticky top-0 z-50">
          <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
            {/* Logo */}
            <Link
              href="/"
              className="text-stone-900 font-semibold tracking-tight text-base hover:text-stone-600 transition-colors"
            >
              Aesthetic Agent
            </Link>

            {/* Nav links */}
            <nav className="flex items-center gap-6">
              <Link
                href="/quiz"
                className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                Quiz
              </Link>
              <Link
                href="/profile"
                className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                My Profile
              </Link>
              <Link
                href="/generate"
                className="text-sm text-stone-500 hover:text-stone-900 transition-colors"
              >
                Generate
              </Link>
            </nav>
          </div>
        </nav>

        {/* Main content */}
        <main className="flex-1">{children}</main>

        {/* Footer */}
        <footer className="bg-white border-t border-stone-200 py-6">
          <div className="max-w-6xl mx-auto px-6">
            <p className="text-xs text-stone-400 text-center">
              &copy; {new Date().getFullYear()} Aesthetic Agent. All rights
              reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
