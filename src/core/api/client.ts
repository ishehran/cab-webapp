import type {
  AnswerQuestionRequest,
  DashboardSnapshotResponse,
  ExamAnswerQuestionRequest,
  ExamClearResponseRequest,
  ExamMarkForReviewRequest,
  ExamSessionResponse,
  ExamSwitchSectionRequest,
  MockQuestionResponse,
} from "@/core/api/contracts";
import { activeMockQuestion, dashboardSnapshot, examSessionSnapshot } from "@/core/mock/data";

const NETWORK_DELAY_MS = 120;

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

export async function getDashboardSnapshot(): Promise<DashboardSnapshotResponse> {
  await sleep(NETWORK_DELAY_MS);
  return dashboardSnapshot;
}

export async function getActiveMockQuestion(): Promise<MockQuestionResponse> {
  await sleep(NETWORK_DELAY_MS);
  return activeMockQuestion;
}

export async function answerMockQuestion(
  payload: AnswerQuestionRequest,
): Promise<MockQuestionResponse> {
  await sleep(NETWORK_DELAY_MS);
  return {
    ...activeMockQuestion,
    selectedOptionId: payload.selectedOptionId,
  };
}

function cloneExamSession(): ExamSessionResponse {
  return JSON.parse(JSON.stringify(examSessionSnapshot)) as ExamSessionResponse;
}

function findQuestionBySection(
  response: ExamSessionResponse,
  sectionId: string,
  questionId: string,
) {
  const section = response.session.sections.find((entry) => entry.section === sectionId);
  if (!section) {
    return null;
  }

  const question = section.questions.find((entry) => entry.id === questionId);
  if (!question) {
    return null;
  }

  return { section, question };
}

export async function getExamSession(): Promise<ExamSessionResponse> {
  await sleep(NETWORK_DELAY_MS);
  return cloneExamSession();
}

export async function answerExamQuestion(
  payload: ExamAnswerQuestionRequest,
): Promise<ExamSessionResponse> {
  await sleep(NETWORK_DELAY_MS);
  const response = cloneExamSession();
  const target = findQuestionBySection(response, payload.section, payload.questionId);

  if (!target) {
    return response;
  }

  target.question.visited = true;
  target.question.selectedOptionId = payload.selectedOptionId;
  target.question.titaAnswer = payload.titaAnswer;
  response.session.activeQuestionId = payload.questionId;
  response.session.activeSection = payload.section;

  return response;
}

export async function markExamQuestionForReview(
  payload: ExamMarkForReviewRequest,
): Promise<ExamSessionResponse> {
  await sleep(NETWORK_DELAY_MS);
  const response = cloneExamSession();
  const target = findQuestionBySection(response, payload.section, payload.questionId);

  if (!target) {
    return response;
  }

  target.question.visited = true;
  target.question.markedForReview = payload.markedForReview;
  response.session.activeQuestionId = payload.questionId;
  response.session.activeSection = payload.section;

  return response;
}

export async function clearExamQuestionResponse(
  payload: ExamClearResponseRequest,
): Promise<ExamSessionResponse> {
  await sleep(NETWORK_DELAY_MS);
  const response = cloneExamSession();
  const target = findQuestionBySection(response, payload.section, payload.questionId);

  if (!target) {
    return response;
  }

  target.question.visited = true;
  target.question.selectedOptionId = null;
  target.question.titaAnswer = null;
  response.session.activeQuestionId = payload.questionId;
  response.session.activeSection = payload.section;

  return response;
}

export async function switchExamSection(
  payload: ExamSwitchSectionRequest,
): Promise<ExamSessionResponse> {
  await sleep(NETWORK_DELAY_MS);
  const response = cloneExamSession();
  const section = response.session.sections.find((entry) => entry.section === payload.section);

  if (!section) {
    return response;
  }

  response.session.activeSection = payload.section;
  response.session.activeQuestionId = section.questions[0]?.id ?? response.session.activeQuestionId;
  return response;
}
