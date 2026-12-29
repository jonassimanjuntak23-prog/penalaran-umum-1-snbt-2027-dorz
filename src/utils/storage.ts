import { ChoiceKey, IrtResultSummary, PersistedProgress, StudyMode } from '../types/exam';

export const STORAGE_KEY = 'pu_gacor_mister_jonas_1_progress_v1';
export const CURRENT_STORAGE_VERSION = 1;
export const DEFAULT_TRYOUT_MINUTES = 30;

export function createEmptyProgress(mode: StudyMode = 'latihan'): PersistedProgress {
  return {
    version: CURRENT_STORAGE_VERSION,
    mode,
    answers: {},
    flaggedQuestions: [],
    lastSlideIndex: 0,
    tryOutActive: false,
    tryOutDurationSeconds: DEFAULT_TRYOUT_MINUTES * 60,
    tryOutRemainingSeconds: DEFAULT_TRYOUT_MINUTES * 60,
    tryOutEndsAtMs: null,
    lastTryOutResult: null,
    updatedAt: new Date().toISOString(),
  };
}

export function loadPersistedProgress(): PersistedProgress | null {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<PersistedProgress>;
    if (!parsed || typeof parsed !== 'object') return null;

    const answers: Record<number, ChoiceKey> = {};
    if (parsed.answers && typeof parsed.answers === 'object') {
      for (const [k, v] of Object.entries(parsed.answers)) {
        const id = Number(k);
        if (
          Number.isInteger(id) &&
          id >= 1 &&
          (v === 'A' || v === 'B' || v === 'C' || v === 'D' || v === 'E')
        ) {
          answers[id] = v;
        }
      }
    }

    const flaggedQuestions = Array.isArray(parsed.flaggedQuestions)
      ? parsed.flaggedQuestions.filter((n): n is number => Number.isInteger(n))
      : [];

    const tryOutDurationSeconds =
      typeof parsed.tryOutDurationSeconds === 'number' && parsed.tryOutDurationSeconds >= 60
        ? Math.round(parsed.tryOutDurationSeconds)
        : DEFAULT_TRYOUT_MINUTES * 60;

    const tryOutActive = Boolean(parsed.tryOutActive);
    const tryOutEndsAtMs =
      typeof parsed.tryOutEndsAtMs === 'number' && Number.isFinite(parsed.tryOutEndsAtMs)
        ? parsed.tryOutEndsAtMs
        : null;

    let tryOutRemainingSeconds =
      typeof parsed.tryOutRemainingSeconds === 'number' && parsed.tryOutRemainingSeconds >= 0
        ? Math.round(parsed.tryOutRemainingSeconds)
        : tryOutDurationSeconds;

    if (tryOutActive && tryOutEndsAtMs !== null) {
      tryOutRemainingSeconds = Math.max(0, Math.ceil((tryOutEndsAtMs - Date.now()) / 1000));
    }

    return {
      version: CURRENT_STORAGE_VERSION,
      mode: parsed.mode === 'tryout' ? 'tryout' : 'latihan',
      answers,
      flaggedQuestions,
      lastSlideIndex:
        typeof parsed.lastSlideIndex === 'number' && parsed.lastSlideIndex >= 0
          ? Math.floor(parsed.lastSlideIndex)
          : 0,
      tryOutActive,
      tryOutDurationSeconds,
      tryOutRemainingSeconds,
      tryOutEndsAtMs,
      lastTryOutResult: (parsed.lastTryOutResult as IrtResultSummary | null) ?? null,
      updatedAt: typeof parsed.updatedAt === 'string' ? parsed.updatedAt : new Date().toISOString(),
    };
  } catch {
    return null;
  }
}

export function savePersistedProgress(progress: PersistedProgress): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    const payload: PersistedProgress = {
      ...progress,
      version: CURRENT_STORAGE_VERSION,
      updatedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore quota/privacy mode errors silently
  }
}

export function clearPersistedProgress(): void {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return;
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage clear errors
  }
}

export function hasSavedSession(progress: PersistedProgress | null): boolean {
  if (!progress) return false;
  return (
    Object.keys(progress.answers).length > 0 ||
    progress.flaggedQuestions.length > 0 ||
    progress.lastSlideIndex > 0 ||
    progress.tryOutActive ||
    progress.lastTryOutResult !== null
  );
}
