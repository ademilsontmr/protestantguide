import { QUIZ_TEST_TYPE } from "@/lib/stripeConfig";

export const QUIZ_SESSION_STORAGE_KEY = "faith_quiz_session";

export interface StoredQuizSession {
  id: string;
  user_name: string | null;
  answers: number[];
  paid: boolean;
  test_type: string;
  created_at: string;
  updated_at: string;
}

function nowIso() {
  return new Date().toISOString();
}

/** Works on HTTP LAN (crypto.randomUUID requires a secure context). */
export function newSessionId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `quiz-${Date.now()}-${Math.random().toString(36).slice(2, 11)}`;
}

export function saveQuizAnswers(answers: number[]): StoredQuizSession {
  let current = readQuizSession();
  if (!current) {
    current = createQuizSession();
  }
  const next: StoredQuizSession = {
    ...current,
    answers,
    updated_at: nowIso(),
  };
  writeQuizSession(next);
  return next;
}

export function readQuizSession(): StoredQuizSession | null {
  try {
    const raw = localStorage.getItem(QUIZ_SESSION_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as StoredQuizSession;
  } catch {
    return null;
  }
}

export function writeQuizSession(session: StoredQuizSession): void {
  localStorage.setItem(QUIZ_SESSION_STORAGE_KEY, JSON.stringify(session));
}

export function clearQuizSessionStorage(): void {
  localStorage.removeItem(QUIZ_SESSION_STORAGE_KEY);
}

export function createQuizSession(): StoredQuizSession {
  const session: StoredQuizSession = {
    id: newSessionId(),
    user_name: null,
    answers: [],
    paid: false,
    test_type: QUIZ_TEST_TYPE,
    created_at: nowIso(),
    updated_at: nowIso(),
  };
  writeQuizSession(session);
  return session;
}

export function patchQuizSession(patch: Partial<StoredQuizSession>): StoredQuizSession | null {
  const current = readQuizSession();
  if (!current) return null;
  const next: StoredQuizSession = {
    ...current,
    ...patch,
    updated_at: nowIso(),
  };
  writeQuizSession(next);
  return next;
}

export function markQuizPaid(): StoredQuizSession | null {
  return patchQuizSession({ paid: true });
}
