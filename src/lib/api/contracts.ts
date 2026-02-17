import type {
  LeaderboardEntry,
  LearnerProfile,
  MockSessionSummary,
  SectionProgress,
  TopicRecommendation,
} from "@/lib/domain/models";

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

