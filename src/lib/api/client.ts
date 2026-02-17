import type {
  AnswerQuestionRequest,
  DashboardSnapshotResponse,
  MockQuestionResponse,
} from "@/lib/api/contracts";
import { activeMockQuestion, dashboardSnapshot } from "@/lib/mock/data";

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

