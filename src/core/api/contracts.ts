import type {
  ExamSection,
  ExamSession,
  LeaderboardEntry,
  LearnerProfile,
  MockSessionSummary,
  SectionProgress,
  TopicRecommendation,
} from "@/core/domain/models";

export interface ApiError {
  code:
    | "UNAUTHORIZED"
    | "FORBIDDEN"
    | "INVALID_INPUT"
    | "NOT_FOUND"
    | "INTERNAL_ERROR";
  message: string;
  requestId: string;
}

export interface DashboardSnapshotResponse {
  profile: LearnerProfile;
  sectionProgress: SectionProgress[];
  upcomingMock: MockSessionSummary;
  weakTopics: TopicRecommendation[];
  leaderboard: LeaderboardEntry[];
}

export interface MockQuestionOption {
  id: string;
  label: string;
  text: string;
}

export interface MockQuestionResponse {
  id: string;
  index: number;
  totalQuestions: number;
  prompt: string;
  options: MockQuestionOption[];
  selectedOptionId: string | null;
}

export interface AnswerQuestionRequest {
  questionId: string;
  selectedOptionId: string | null;
  markForReview: boolean;
}

export interface ExamSessionResponse {
  session: ExamSession;
}

export interface ExamAnswerQuestionRequest {
  section: ExamSection;
  questionId: string;
  selectedOptionId: string | null;
  titaAnswer: string | null;
}

export interface ExamMarkForReviewRequest {
  section: ExamSection;
  questionId: string;
  markedForReview: boolean;
}

export interface ExamClearResponseRequest {
  section: ExamSection;
  questionId: string;
}

export interface ExamSwitchSectionRequest {
  section: ExamSection;
}
