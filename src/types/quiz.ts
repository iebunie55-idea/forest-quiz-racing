export type CategoryId = '한국사 인물' | '나라의 수도' | '사자성어';

export type Difficulty = '기초' | '보통' | '심화';

export interface QuizQuestion {
  id: string;
  category: CategoryId;
  difficulty: Difficulty;
  question: string;
  options: [string, string, string, string];
  answer: 1 | 2 | 3 | 4;
  hint: string;
  explanation: string;
}

export interface CategoryMeta {
  id: CategoryId;
  title: string;
  subtitle: string;
  description: string;
  questionCount: number;
  courseIndex: string;
}

export type ScreenType = 'home' | 'quiz' | 'result' | 'reviewResult';

export type QuizMode = 'normal' | 'review';

export interface StorageData {
  bestScore: number;
  bestCombo: number;
  wrongAnswers: string[];
}
