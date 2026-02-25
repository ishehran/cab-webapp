import type { ExamQuestion, ExamSection, ExamSession } from "@/core/domain/models";

export type PaletteStatus =
  | "answered"
  | "not_answered"
  | "not_visited"
  | "marked"
  | "answered_marked";

export interface SectionStats {
  answered: number;
  notAnswered: number;
  notVisited: number;
  marked: number;
  answeredMarked: number;
}

export function formatTime(seconds: number): string {
  const safeValue = Math.max(seconds, 0);
  const mins = Math.floor(safeValue / 60);
  const secs = safeValue % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

function isQuestionAnswered(question: ExamQuestion): boolean {
  if (question.type === "tita") {
    return Boolean(question.titaAnswer && question.titaAnswer.trim().length > 0);
  }

  return Boolean(question.selectedOptionId);
}

export function getQuestionStatus(question: ExamQuestion): PaletteStatus {
  if (!question.visited) {
    return "not_visited";
  }

  const answered = isQuestionAnswered(question);
  if (question.markedForReview && answered) {
    return "answered_marked";
  }

  if (question.markedForReview) {
    return "marked";
  }

  if (answered) {
    return "answered";
  }

  return "not_answered";
}

export function getSectionStats(questions: ExamQuestion[]): SectionStats {
  return questions.reduce<SectionStats>(
    (summary, question) => {
      const status = getQuestionStatus(question);
      if (status === "answered") {
        summary.answered += 1;
      }
      if (status === "not_answered") {
        summary.notAnswered += 1;
      }
      if (status === "not_visited") {
        summary.notVisited += 1;
      }
      if (status === "marked") {
        summary.marked += 1;
      }
      if (status === "answered_marked") {
        summary.answeredMarked += 1;
      }
      return summary;
    },
    {
      answered: 0,
      notAnswered: 0,
      notVisited: 0,
      marked: 0,
      answeredMarked: 0,
    },
  );
}

export function updateQuestionInSession(
  session: ExamSession,
  sectionId: ExamSection,
  questionId: string,
  updater: (question: ExamQuestion) => ExamQuestion,
): ExamSession {
  return {
    ...session,
    sections: session.sections.map((section) => {
      if (section.section !== sectionId) {
        return section;
      }

      return {
        ...section,
        questions: section.questions.map((question) =>
          question.id === questionId ? updater(question) : question,
        ),
      };
    }),
  };
}

export function cloneSession(session: ExamSession): ExamSession {
  return JSON.parse(JSON.stringify(session)) as ExamSession;
}

export function normalizeSession(session: ExamSession): ExamSession {
  const sectionsById = new Map(session.sections.map((section) => [section.section, section]));
  const orderedSections = session.sectionOrder.filter((sectionId) => sectionsById.has(sectionId));
  const fallbackSectionId = orderedSections[0] ?? session.sections[0]?.section ?? session.activeSection;
  const activeSectionId = sectionsById.has(session.activeSection)
    ? session.activeSection
    : fallbackSectionId;
  const activeSection = sectionsById.get(activeSectionId);
  const hasActiveQuestion = activeSection?.questions.some(
    (question) => question.id === session.activeQuestionId,
  );
  const normalizedQuestionId = hasActiveQuestion
    ? session.activeQuestionId
    : (activeSection?.questions[0]?.id ?? session.activeQuestionId);

  return {
    ...session,
    sectionOrder:
      orderedSections.length > 0 ? orderedSections : session.sections.map((section) => section.section),
    activeSection: activeSectionId,
    activeQuestionId: normalizedQuestionId,
  };
}
