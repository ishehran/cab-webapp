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

