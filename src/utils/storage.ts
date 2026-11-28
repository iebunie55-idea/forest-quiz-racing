import { QUIZ_QUESTIONS } from '../data/questions';
import type { StorageData } from '../types/quiz';

export const STORAGE_KEYS = {
  BEST_SCORE: 'forestQuiz_bestScore',
  BEST_COMBO: 'forestQuiz_bestCombo',
  WRONG_ANSWERS: 'forestQuiz_wrongAnswers'
} as const;

const VALID_QUESTION_IDS = new Set(QUIZ_QUESTIONS.map((q) => q.id));

export function loadInitialStorageData(): StorageData {
  let bestScore = 0;
  let bestCombo = 0;
  let wrongAnswers: string[] = [];

  try {
    const rawScore = window.localStorage.getItem(STORAGE_KEYS.BEST_SCORE);
    if (rawScore !== null) {
      const parsedScore = parseInt(rawScore, 10);
      if (!Number.isNaN(parsedScore) && parsedScore >= 0 && parsedScore <= 100) {
        bestScore = parsedScore;
      }
    }

    const rawCombo = window.localStorage.getItem(STORAGE_KEYS.BEST_COMBO);
    if (rawCombo !== null) {
      const parsedCombo = parseInt(rawCombo, 10);
      if (!Number.isNaN(parsedCombo) && parsedCombo >= 0 && parsedCombo <= 10) {
        bestCombo = parsedCombo;
      }
    }

    const rawWrong = window.localStorage.getItem(STORAGE_KEYS.WRONG_ANSWERS);
    if (rawWrong !== null) {
      const parsedWrong: unknown = JSON.parse(rawWrong);
      if (Array.isArray(parsedWrong)) {
        const uniqueValidIds = Array.from(
          new Set(
            parsedWrong.filter(
              (id): id is string =>
                typeof id === 'string' && VALID_QUESTION_IDS.has(id)
            )
          )
        );
        wrongAnswers = uniqueValidIds;
      }
    }
  } catch (error) {
    console.warn(
      '저장된 학습 데이터를 불러오는 중 오류가 발생하여 기본값을 사용합니다.',
      error
    );
  }

  return { bestScore, bestCombo, wrongAnswers };
}

export function safeSetItem(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch (error) {
    console.warn(
      '데이터 저장에 실패했습니다. 현재 세션에서만 기록이 유지됩니다.',
      error
    );
  }
}
