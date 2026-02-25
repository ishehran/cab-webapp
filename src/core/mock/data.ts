import type {
  DashboardSnapshotResponse,
  ExamSessionResponse,
  MockQuestionResponse,
} from "@/core/api/contracts";
import type { ExamQuestion, ExamSection, ExamSectionState } from "@/core/domain/models";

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

const varcPassage = [
  "For the Maya of the Classic period, who lived in Southern Mexico and Central America between 250 and 900 CE, the category of persons was not coincident with human beings, as it is for us.",
  "I examined a specific category of ancient Maya images, found painted in scenes on ceramic vessels. I sought out instances in which faces were shown on inanimate objects.",
  "The Maya saw personhood as activated by experiencing certain bodily needs and through participation in certain social activities.",
  "Personhood was a nonbinary proposition for the Maya. Entities were able to be persons while also being something else.",
];

const varcPassageCuttlefish = [
  "Cuttlefish are full of personality, as behavioral ecologist Alexandra Schnell found out while researching the cephalopod's potential to display self-control.",
  "Self-control is thought to be the cornerstone of intelligence, as it is an important prerequisite for complex decision-making and planning for the future, says Schnell.",
  "Schnell's study used a modified version of the marshmallow test. In the original marshmallow test, psychologist Walter Mischel presented children between age four and six with one marshmallow and told them that if they waited 15 minutes and didn't eat it, he would give them a second marshmallow.",
  "In cuttlefish studies, the researchers worked with symbols and food rewards, and found that cuttlefish could wait for better outcomes and adjust behavior across trials.",
  "Not every species can use self-control, but most of the animals that can share another trait in common: long, social lives.",
];

function buildQuestion(
  section: ExamSection,
  index: number,
  overrides: Partial<ExamQuestion> = {},
): ExamQuestion {
  const id = `${section}_q${index}`;
  return {
    id,
    index,
    type: "mcq",
    prompt: `Question ${index} from ${section.toUpperCase()} section.`,
    passage: undefined,
    options: [
      { id: `${id}_a`, label: "A", text: "Option A" },
      { id: `${id}_b`, label: "B", text: "Option B" },
      { id: `${id}_c`, label: "C", text: "Option C" },
      { id: `${id}_d`, label: "D", text: "Option D" },
    ],
    selectedOptionId: null,
    titaAnswer: null,
    marksForCorrect: 3,
    negativeMarks: 1,
    visited: false,
    markedForReview: false,
    ...overrides,
  };
}

const varcQuestions: ExamQuestion[] = Array.from({ length: 24 }, (_, idx) =>
  buildQuestion("varc", idx + 1),
);

varcQuestions[0] = buildQuestion("varc", 1, {
  passage: varcPassage,
  prompt:
    "On the basis of the passage, which one of the following worldviews can be inferred to be closest to that of the Classic Maya?",
  visited: true,
});

varcQuestions[1] = buildQuestion("varc", 2, {
  visited: true,
});
varcQuestions[2] = buildQuestion("varc", 3, { visited: false });
varcQuestions[3] = buildQuestion("varc", 4, { visited: false });
varcQuestions[4] = buildQuestion("varc", 5, { visited: false });
varcQuestions[5] = buildQuestion("varc", 6, { visited: false });
varcQuestions[6] = buildQuestion("varc", 7, { visited: true, markedForReview: true });
varcQuestions[7] = buildQuestion("varc", 8, { visited: true, selectedOptionId: "varc_q8_c" });
varcQuestions[8] = buildQuestion("varc", 9, { visited: true, selectedOptionId: "varc_q9_a" });
varcQuestions[9] = buildQuestion("varc", 10, { visited: true, markedForReview: true });
varcQuestions[10] = buildQuestion("varc", 11, { visited: true, selectedOptionId: "varc_q11_d" });
varcQuestions[11] = buildQuestion("varc", 12, { visited: true });
varcQuestions[12] = buildQuestion("varc", 13, { visited: false });
varcQuestions[13] = buildQuestion("varc", 14, { visited: false });
varcQuestions[14] = buildQuestion("varc", 15, { visited: false });
varcQuestions[15] = buildQuestion("varc", 16, { visited: true });
varcQuestions[16] = buildQuestion("varc", 17, { visited: false });
varcQuestions[17] = buildQuestion("varc", 18, { visited: false });
varcQuestions[18] = buildQuestion("varc", 19, {
  passage: varcPassageCuttlefish,
  prompt:
    "All of the following constitute a point of difference between the 'original' and 'modified' versions of the marshmallow test EXCEPT that:",
  options: [
    {
      id: "varc_q19_a",
      label: "A",
      text: "the former had human subjects, while the latter had cuttlefish.",
    },
    {
      id: "varc_q19_b",
      label: "B",
      text: "the former correlated self-control and future success, while the latter correlated self-control and survival advantages.",
    },
    {
      id: "varc_q19_c",
      label: "C",
      text: "the former used verbal communication with its subjects, while the latter had to develop a symbolic means of communication.",
    },
    {
      id: "varc_q19_d",
      label: "D",
      text: "the former was performed over a longer time span than the latter.",
    },
  ],
  visited: true,
});
varcQuestions[19] = buildQuestion("varc", 20, { visited: false });
varcQuestions[20] = buildQuestion("varc", 21, { visited: false });
varcQuestions[21] = buildQuestion("varc", 22, { visited: false });
varcQuestions[22] = buildQuestion("varc", 23, { visited: false });
varcQuestions[23] = buildQuestion("varc", 24, { visited: false });

const dilrQuestions: ExamQuestion[] = Array.from({ length: 20 }, (_, idx) =>
  buildQuestion("dilr", idx + 1),
);
dilrQuestions[0] = buildQuestion("dilr", 1, {
  prompt: "A set-based arrangement puzzle with four sub-questions.",
  visited: true,
});

const qaQuestions: ExamQuestion[] = Array.from({ length: 22 }, (_, idx) =>
  buildQuestion("qa", idx + 1, {
    prompt: `Quantitative Aptitude problem ${idx + 1}.`,
  }),
);
qaQuestions[0] = buildQuestion("qa", 1, { visited: true });
qaQuestions[1] = buildQuestion("qa", 2, { visited: true });

const examSections: ExamSectionState[] = [
  {
    section: "varc",
    label: "VARC",
    totalQuestions: 24,
    questions: varcQuestions,
  },
  {
    section: "dilr",
    label: "DILR",
    totalQuestions: 20,
    questions: dilrQuestions,
  },
  {
    section: "qa",
    label: "QA",
    totalQuestions: 22,
    questions: qaQuestions,
  },
];

export const examSessionSnapshot: ExamSessionResponse = {
  session: {
    id: "exam_2023_mock_1",
    examTitle: "CAT 2023 Mock Exam",
    candidateName: "John Smith",
    candidateAvatarSrc: "/logo/cat-town-logo-main.png",
    timeLeftSeconds: 231,
    sectionOrder: ["varc", "dilr", "qa"],
    activeSection: "varc",
    activeQuestionId: "varc_q19",
    sections: examSections,
  },
};
