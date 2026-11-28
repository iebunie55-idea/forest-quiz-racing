import { getEncouragementMessage } from '../data/questions';
import type { CategoryId } from '../types/quiz';
import { ForestLogoIcon } from './Icons';

interface ResultScreenProps {
  category: CategoryId | null;
  score: number;
  correctCount: number;
  wrongCount: number;
  maxCombo: number;
  isNewBestScore: boolean;
  isNewBestCombo: boolean;
  totalWrongNoteCount: number;
  onRetryCategory: () => void;
  onStartReview: () => void;
  onGoHome: () => void;
}

export function ResultScreen({
  category,
  score,
  correctCount,
  wrongCount,
  maxCombo,
  isNewBestScore,
  isNewBestCombo,
  totalWrongNoteCount,
  onRetryCategory,
  onStartReview,
  onGoHome
}: ResultScreenProps) {
  const totalQuestions = correctCount + wrongCount;
  const accuracy =
    totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const encouragement = getEncouragementMessage(score);
  const hasNewRecord = isNewBestScore || isNewBestCombo;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-center">
        <div className="inline-flex items-center justify-center mb-4">
          <ForestLogoIcon className="w-14 h-14" />
        </div>

        <p className="text-xs sm:text-sm font-bold text-emerald-700 mb-1.5 tabular-nums">
          레이싱 완주 코스: {category} · 최종 주행 거리 {accuracy}%
        </p>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 text-balance">
          {encouragement}
        </h1>

        {hasNewRecord && (
          <p className="text-sm font-bold text-amber-700 mt-1 mb-2">
            새로운 코스 최고 기록을 달성했습니다!
          </p>
        )}

        {/* Clean metric grid separated by subtle dividers (no cards inside cards) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-4 my-7 py-6 border-y border-slate-200/80 tabular-nums">
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              이번 판 점수
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-700">
              {score}점
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              정답률
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-slate-900">
              {accuracy}%
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              이번 판 최고 콤보
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-amber-600">
              {maxCombo}연속
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              정답 개수
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              {correctCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              오답 개수
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              {wrongCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              누적 오답 노트
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              {totalWrongNoteCount}문제
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRetryCategory}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap"
          >
            다시 도전하기
          </button>

          <button
            type="button"
            onClick={onStartReview}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 cursor-pointer whitespace-nowrap tabular-nums"
          >
            오답 노트 다시 풀기 ({totalWrongNoteCount}문제)
          </button>
        </div>

        <button
          type="button"
          onClick={onGoHome}
          className="w-full min-h-[46px] mt-3 px-5 py-2.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer"
        >
          첫 화면으로 돌아가기
        </button>
      </div>
    </main>
  );
}
