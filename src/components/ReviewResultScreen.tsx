import { CheckCircleIcon } from './Icons';

interface ReviewResultScreenProps {
  reviewedCount: number;
  solvedCount: number;
  stillWrongCount: number;
  remainingWrongCount: number;
  isEmptyStart: boolean;
  onRetryRemaining: () => void;
  onGoHome: () => void;
}

export function ReviewResultScreen({
  reviewedCount,
  solvedCount,
  stillWrongCount,
  remainingWrongCount,
  isEmptyStart,
  onRetryRemaining,
  onGoHome
}: ReviewResultScreenProps) {
  if (isEmptyStart) {
    return (
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-12">
        <div className="bg-white rounded-2xl p-8 border border-slate-200 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 mb-4">
            <CheckCircleIcon className="w-8 h-8" />
          </div>
          <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 mb-3 text-balance">
            틀린 문제가 없어요. 새로운 탐험에 도전해 보세요!
          </h1>
          <p className="text-slate-600 text-sm sm:text-base mb-8">
            현재 오답 노트에 저장된 문제가 없습니다. 원하는 주제를 선택해 퀴즈를 풀어보세요.
          </p>
          <button
            type="button"
            onClick={onGoHome}
            className="w-full sm:w-auto min-w-[220px] min-h-[50px] px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap"
          >
            시작 화면으로 돌아가기
          </button>
        </div>
      </main>
    );
  }

  const reviewAccuracy =
    reviewedCount > 0 ? Math.round((solvedCount / reviewedCount) * 100) : 0;

  return (
    <main className="max-w-3xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 text-center">
        <p className="text-xs sm:text-sm font-bold text-amber-700 mb-1.5">
          오답 복습 완료
        </p>

        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mb-2 text-balance">
          {remainingWrongCount === 0
            ? '모든 오답을 해결했어요.'
            : '오답 복습을 마쳤습니다!'}
        </h1>
        <p className="text-slate-600 text-sm sm:text-base mb-6">
          {remainingWrongCount === 0
            ? '오답 노트의 모든 문제를 완벽하게 정복했습니다.'
            : '다시 틀린 문제는 오답 노트에 남아 언제든 다시 복습할 수 있습니다.'}
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-y-5 gap-x-4 my-7 py-6 border-y border-slate-200/80 tabular-nums">
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              복습한 문제 수
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              {reviewedCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              해결한 오답 문제
            </div>
            <div className="font-display text-2xl sm:text-3xl font-extrabold text-emerald-700">
              {solvedCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              다시 틀린 문제
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-amber-600">
              {stillWrongCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              남아 있는 전체 오답
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-800">
              {remainingWrongCount}문제
            </div>
          </div>
          <div>
            <div className="text-xs sm:text-sm font-medium text-slate-500 mb-1">
              복습 정답률
            </div>
            <div className="font-display text-xl sm:text-2xl font-bold text-slate-900">
              {reviewAccuracy}%
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          {remainingWrongCount > 0 && (
            <button
              type="button"
              onClick={onRetryRemaining}
              className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 cursor-pointer whitespace-nowrap tabular-nums"
            >
              남은 오답 다시 풀기 ({remainingWrongCount}문제)
            </button>
          )}

          <button
            type="button"
            onClick={onGoHome}
            className="w-full min-h-[50px] px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap"
          >
            첫 화면으로 돌아가기
          </button>
        </div>
      </div>
    </main>
  );
}
