import type {
  DashboardSnapshotResponse,
  MockQuestionResponse,
} from "@/lib/api/contracts";

export const dashboardSnapshot: DashboardSnapshotResponse = {
  profile: {
    id: "learner_1001",
    name: "Aarav",
    role: "student",
    targetPercentile: 99,
    xp: 4520,
    streakDays: 14,
  },
  sectionProgress: [
    {
      section: "quant",
      accuracy: 82,
      speedScore: 76,
      percentileEstimate: 91,
    },
    {
      section: "lrdi",
      accuracy: 78,
      speedScore: 70,
      percentileEstimate: 87,
    },
    {
      section: "varc",
      accuracy: 84,
      speedScore: 81,
      percentileEstimate: 93,
    },
  ],
  upcomingMock: {
    id: "mock_2026_04",
    title: "All India Mock #4",
    section: "varc",
    totalQuestions: 66,
    attemptedQuestions: 0,
    timeRemainingSeconds: 183000,
  },
  weakTopics: [
    {
      topic: "Permutations and Combinations",
      section: "quant",
      confidenceGap: 18,
      recommendedDrillCount: 3,
    },
    {
      topic: "Critical Reasoning",
      section: "varc",
      confidenceGap: 14,
      recommendedDrillCount: 2,
    },
    {
      topic: "Games and Tournaments",
      section: "lrdi",
      confidenceGap: 16,
      recommendedDrillCount: 2,
    },
  ],
  leaderboard: [
    { rank: 132, displayName: "Aarav", percentile: 96.1, rankDelta: 10 },
    { rank: 133, displayName: "Riya", percentile: 96.0, rankDelta: -4 },
    { rank: 134, displayName: "Kabir", percentile: 95.9, rankDelta: 2 },
  ],
};

export const activeMockQuestion: MockQuestionResponse = {
  id: "q_varc_15",
  index: 15,
  totalQuestions: 24,
  prompt:
    "Which statement best captures the author's argument about competitive exam preparation and behavioral consistency?",
  selectedOptionId: "opt_b",
  options: [
    {
      id: "opt_a",
      label: "A",
      text: "Performance depends mostly on innate aptitude and not on process design.",
    },
    {
      id: "opt_b",
      label: "B",
      text: "Feedback loops and deliberate consistency are more predictive than raw volume.",
    },
    {
      id: "opt_c",
      label: "C",
      text: "Motivation alone is sufficient if the learner studies enough hours daily.",
    },
    {
      id: "opt_d",
      label: "D",
      text: "Test-day variance is random and cannot be reduced through structured routines.",
    },
  ],
};
