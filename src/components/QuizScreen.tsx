import { getDifficultyTextColor } from '../data/questions';
import type { CategoryId, QuizMode, QuizQuestion } from '../types/quiz';
import { ArcadeGateRacingTrack } from './ArcadeGateRacingTrack';
import { AlertCircleIcon, CheckCircleIcon, LightbulbIcon } from './Icons';

interface QuizScreenProps {
  mode: QuizMode;
  categoryTitle: CategoryId | null;
  questions: QuizQuestion[];
  currentIndex: number;
  score: number;
  combo: number;
  showHint: boolean;
  selectedAnswer: number | null;
  isAnswerLocked: boolean;
  isMuted: boolean;
  onToggleHint: () => void;
  onSelectAnswer: (lane: number) => void;
  onRequestQuit: () => void;
}

export function QuizScreen({
  mode,
  categoryTitle,
  questions,
  currentIndex,
  score,
  combo,
  showHint,
  selectedAnswer,
  isAnswerLocked,
  isMuted,
  onToggleHint,
  onSelectAnswer,
  onRequestQuit
}: QuizScreenProps) {
  const currentQuestion = questions[currentIndex];
  const totalQuestions = questions.length;
  const isReviewMode = mode === 'review';

  if (!currentQuestion) return null;

  const completedCount = selectedAnswer !== null ? currentIndex + 1 : currentIndex;
  const percentage =
    totalQuestions > 0 ? Math.min(100, Math.round((completedCount / totalQuestions) * 100)) : 0;
  const isAnswered = selectedAnswer !== null;
  const isCorrect = isAnswered && selectedAnswer === currentQuestion.answer;
  const correctAnswerText = currentQuestion.options[currentQuestion.answer - 1];

  return (
    <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 pb-8">
      {/* Compact single-surface HUD & Progress bar */}
      <div className="mb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm mb-2">
          <div className="flex items-center gap-2 font-bold text-slate-800">
            <span className={isReviewMode ? 'text-amber-700' : 'text-emerald-700'}>
              {isReviewMode ? '오답 복습 그랑프리' : `트랙: ${categoryTitle}`}
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="font-display tabular-nums text-slate-700">
              구간 {currentIndex + 1} / {totalQuestions}
            </span>
          </div>

          <div className="flex items-center gap-3 tabular-nums">
            <span className="text-slate-600 font-medium">
              점수{' '}
              <strong className="font-display font-extrabold text-emerald-700 text-sm sm:text-base">
                {score}점
              </strong>
            </span>
            <span className="text-slate-300" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-600 font-medium">
              부스터{' '}
              <strong
                className={`font-display font-extrabold text-sm sm:text-base ${
                  combo > 0 ? 'text-amber-600' : 'text-slate-500'
                }`}
              >
                {combo}연속
              </strong>
            </span>
            <span className="text-slate-300 hidden sm:inline" aria-hidden="true">
              ·
            </span>
            <span className="text-slate-500 font-semibold hidden sm:inline">
              {percentage}% 완료
            </span>
          </div>
        </div>

        <div
          className="w-full h-2 bg-slate-200 rounded-full overflow-hidden"
          role="progressbar"
          aria-label="탐험 진행률"
          aria-valuenow={percentage}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-emerald-600 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${percentage}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <section className="bg-white rounded-2xl px-5 py-4 sm:px-6 sm:py-5 border border-slate-200 mb-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div className="flex items-center gap-2 text-xs sm:text-sm font-semibold">
            <span className={getDifficultyTextColor(currentQuestion.difficulty)}>
              난이도: {currentQuestion.difficulty}
            </span>
            {isReviewMode && (
              <>
                <span className="text-slate-300" aria-hidden="true">
                  ·
                </span>
                <span className="text-slate-500">
                  원래 주제: {currentQuestion.category}
                </span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleHint}
            aria-expanded={showHint}
            className="min-h-[36px] px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-600 cursor-pointer whitespace-nowrap shrink-0"
          >
            <LightbulbIcon className="w-4 h-4" />
            <span>{showHint ? '힌트 숨기기' : '힌트 보기'}</span>
          </button>
        </div>

        <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 leading-snug text-balance">
          {currentQuestion.question}
        </h2>

        {showHint && (
          <div
            className="mt-3 px-4 py-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-950 text-sm leading-relaxed"
            role="region"
            aria-label="문제 힌트"
          >
            <strong className="font-bold text-amber-800 mr-1.5">힌트 안내:</strong>
            {currentQuestion.hint}
          </div>
        )}
      </section>

      {/* 60fps 4-Lane Racing Track + Synchronized 4-Lane Option Strip */}
      <div className="mb-3.5">
        <ArcadeGateRacingTrack
          options={currentQuestion.options}
          correctAnswer={currentQuestion.answer}
          selectedLane={selectedAnswer}
          onSelectLane={onSelectAnswer}
          onPassGate={onSelectAnswer}
          isAnswerLocked={isAnswerLocked}
          combo={combo}
          currentIndex={currentIndex}
          totalQuestions={totalQuestions}
          isMuted={isMuted}
        />
      </div>

      {/* Live Feedback Banner + Quit Action */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div aria-live="polite" className="flex-1 min-h-[56px] flex items-center">
          {isAnswered ? (
            <div
              className={`w-full px-4 py-3 rounded-xl border flex items-start gap-2.5 ${
                isCorrect
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                  : 'bg-amber-50 border-amber-300 text-amber-950'
              }`}
            >
              {isCorrect ? (
                <CheckCircleIcon className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              ) : (
                <AlertCircleIcon className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
              )}
              <div className="text-sm leading-snug">
                <p className="font-extrabold">
                  {isCorrect
                    ? '정답 게이트 통과! 부스터가 가속됩니다.'
                    : `아쉬워요! 정답은 ${currentQuestion.answer}번 '${correctAnswerText}' 게이트입니다.`}
                </p>
                <p className="text-xs sm:text-sm text-slate-700 mt-0.5">
                  {currentQuestion.explanation}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-xs sm:text-sm text-slate-500">
              키보드 좌/우 화살표(← →)로 차선을 이동하고 Space 또는 1~4 키로 게이트를 통과하세요.
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={onRequestQuit}
          className="w-full sm:w-auto min-h-[44px] px-4 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-300 text-slate-700 font-bold text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 cursor-pointer whitespace-nowrap shrink-0"
        >
          처음 화면으로 돌아가기
        </button>
      </div>
    </main>
  );
}
