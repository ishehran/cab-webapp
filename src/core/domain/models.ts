export type CatSection = "quant" | "lrdi" | "varc";

export type UserRole = "student" | "mentor" | "admin";

export interface LearnerProfile {
  id: string;
  name: string;
  role: UserRole;
  targetPercentile: number;
  xp: number;
  streakDays: number;
}

export interface SectionProgress {
  section: CatSection;
  accuracy: number;
  speedScore: number;
  percentileEstimate: number;
}

export interface MockSessionSummary {
  id: string;
  title: string;
  section: CatSection;
  totalQuestions: number;
  attemptedQuestions: number;
  timeRemainingSeconds: number;
}

export interface TopicRecommendation {
  topic: string;
  section: CatSection;
  confidenceGap: number;
  recommendedDrillCount: number;
}

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  percentile: number;
  rankDelta: number;
}

export type ExamSection = "varc" | "dilr" | "qa";

export type ExamQuestionType = "mcq" | "tita";

export interface ExamQuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface ExamQuestion {
  id: string;
  index: number;
  type: ExamQuestionType;
  prompt: string;
  passage?: string[];
  options?: ExamQuestionOption[];
  selectedOptionId: string | null;
  titaAnswer: string | null;
  marksForCorrect: number;
  negativeMarks: number;
  visited: boolean;
  markedForReview: boolean;
}

export interface ExamSectionState {
  section: ExamSection;
  label: string;
  totalQuestions: number;
  questions: ExamQuestion[];
}

export interface ExamSession {
  id: string;
  examTitle: string;
  candidateName: string;
  candidateAvatarSrc: string;
  timeLeftSeconds: number;
  sectionOrder: ExamSection[];
  activeSection: ExamSection;
  activeQuestionId: string;
  sections: ExamSectionState[];
}
