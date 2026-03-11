"use client";

import { useState, useEffect } from "react";

const SESSION_STORAGE_KEY = "aesthetic_agent_session_id";

interface SessionState {
  userId: string | null;
  sessionId: string | null;
  isLoading: boolean;
  error: string | null;
}

interface SessionResponse {
  sessionId: string;
  userId: string;
}

async function fetchSession(sessionId: string): Promise<SessionResponse | null> {
  const res = await fetch(`/api/session?sessionId=${encodeURIComponent(sessionId)}`);
  if (res.status === 404) return null;
  if (!res.ok) throw new Error(`Failed to fetch session: ${res.status}`);
  return res.json() as Promise<SessionResponse>;
}

async function createSession(): Promise<SessionResponse> {
  const res = await fetch("/api/session", { method: "POST" });
  if (!res.ok) throw new Error(`Failed to create session: ${res.status}`);
  return res.json() as Promise<SessionResponse>;
}

export function useSession(): SessionState {
  const [state, setState] = useState<SessionState>({
    userId: null,
    sessionId: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let cancelled = false;

    async function initSession() {
      try {
        const stored =
          typeof window !== "undefined"
            ? localStorage.getItem(SESSION_STORAGE_KEY)
            : null;

        let session: SessionResponse | null = null;

        if (stored) {
          // Try to resume existing session
          try {
            session = await fetchSession(stored);
          } catch {
            // Session fetch failed — fall through to create a new one
          }
        }

        if (!session) {
          // Create a fresh session
          session = await createSession();
          if (typeof window !== "undefined") {
            localStorage.setItem(SESSION_STORAGE_KEY, session.sessionId);
          }
        }

        if (!cancelled) {
          setState({
            userId: session.userId,
            sessionId: session.sessionId,
            isLoading: false,
            error: null,
          });
        }
      } catch (err) {
        if (!cancelled) {
          setState((prev) => ({
            ...prev,
            isLoading: false,
            error: err instanceof Error ? err.message : "Unknown error",
          }));
        }
      }
    }

    void initSession();

    return () => {
      cancelled = true;
    };
  }, []);

  return state;
}
