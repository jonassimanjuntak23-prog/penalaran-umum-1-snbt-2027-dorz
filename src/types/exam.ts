export type ChoiceKey = 'A' | 'B' | 'C' | 'D' | 'E';

export interface ChoiceOption {
  key: ChoiceKey;
  text: string;
}

export interface TableStimulusData {
  caption?: string;
  headers: string[];
  rows: string[][];
}

export interface ImageStimulusData {
  src: string;
  alt: string;
  caption?: string;
  /** Accessible transcript for screen readers & bilingual narrator only (never replaces visual image) */
  narratorSummary: string;
}

export interface StimulusBlock {
  type: 'text' | 'table' | 'image';
  title?: string;
  text?: string;
  table?: TableStimulusData;
  image?: ImageStimulusData;
}

export interface Explanation {
  answerKey: ChoiceKey;
  concept: string;
  formal: string;
  fastTrick: string;
  wrongOptions: Record<ChoiceKey, string>;
  conclusionAndTips: string;
  verificationNote?: string;
}

export interface IrtParameters {
  /** Discrimination parameter (a) in IRT 2PL */
  a: number;
  /** Difficulty parameter (b) in IRT 2PL */
  b: number;
}

export interface QuestionItem {
  id: number;
  number: number;
  topic: string;
  stem: string;
  /** Optional inline table inside this question (e.g., Q2 statement matrix or Q21 scoring table) */
  inlineTable?: TableStimulusData;
  /** Optional fraction rendering hint shown cleanly inline */
  mathHighlight?: string;
  /** Statements list such as (i), (ii), (iii), (iv) in Q30 */
  romanItems?: string[];
  /** Follow-up prompt after inline table or romanItems */
  afterPrompt?: string;
  choices: ChoiceOption[];
  correctAnswer: ChoiceKey;
  explanation: Explanation;
  irt: IrtParameters;
  needsVerification?: boolean;
}

export interface QuestionSlide {
  slideIndex: number; // 0-based (0..28)
  slideNumber: number; // 1-based (1..29)
  label: string; // e.g., "Soal 1" or "Soal 24–25"
  groupType: 'standalone' | 'shared-stimulus' | 'single-stimulus';
  headerMotivation: string;
  footerMotivation: string;
  stimulus?: StimulusBlock;
  questions: QuestionItem[];
}

export type AppView = 'cover' | 'workspace' | 'results';
export type StudyMode = 'latihan' | 'tryout';

export interface IrtResultSummary {
  irtScore: number; // bounded 200..800
  theta: number; // estimated ability parameter
  correctCount: number;
  wrongCount: number;
  blankCount: number;
  totalQuestions: number;
  accuracyPercent: number;
  abilityLevel: string;
  abilityDescription: string;
  topicBreakdown: Array<{
    topic: string;
    correct: number;
    total: number;
    percent: number;
  }>;
  recommendations: string[];
  completedAt: string;
  mode: StudyMode;
  durationUsedSeconds?: number;
}

export interface PersistedProgress {
  version: number;
  mode: StudyMode;
  answers: Record<number, ChoiceKey>;
  flaggedQuestions: number[];
  lastSlideIndex: number;
  /** Active try out countdown metadata persisted across refreshes */
  tryOutActive: boolean;
  tryOutDurationSeconds: number;
  tryOutRemainingSeconds: number;
  tryOutEndsAtMs: number | null;
  lastTryOutResult: IrtResultSummary | null;
  updatedAt: string;
}
