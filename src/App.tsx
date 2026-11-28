import { useState, useEffect, useRef, useCallback } from 'react';
import { QUIZ_QUESTIONS } from './data/questions';
import type { CategoryId, QuizMode, QuizQuestion, ScreenType } from './types/quiz';
import {
  STORAGE_KEYS,
  loadInitialStorageData,
  safeSetItem
} from './utils/storage';
import {
  playCorrectGateSound,
  playFinishFanfareSound,
  playWrongGateSound
} from './utils/sound';
import { Header } from './components/Header';
import { HomeScreen } from './components/HomeScreen';
import { QuizScreen } from './components/QuizScreen';
import { ResultScreen } from './components/ResultScreen';
import { ReviewResultScreen } from './components/ReviewResultScreen';
import { QuitConfirmModal } from './components/QuitConfirmModal';

export default function App() {
  const initialStorage = useRef(loadInitialStorageData()).current;

  const [screen, setScreen] = useState<ScreenType>('home');
  const [mode, setMode] = useState<QuizMode>('normal');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | null>(null);
  const [activeQuestions, setActiveQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [score, setScore] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [wrongCount, setWrongCount] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswerLocked, setIsAnswerLocked] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);

  const [bestScore, setBestScore] = useState<number>(initialStorage.bestScore);
  const [bestCombo, setBestCombo] = useState<number>(initialStorage.bestCombo);
  const [wrongAnswers, setWrongAnswers] = useState<string[]>(
    initialStorage.wrongAnswers
  );

  const [recordFlags, setRecordFlags] = useState<{
    isNewBestScore: boolean;
    isNewBestCombo: boolean;
  }>({
    isNewBestScore: false,
    isNewBestCombo: false
  });
  const [isEmptyReviewStart, setIsEmptyReviewStart] = useState<boolean>(false);
  const [isQuitModalOpen, setIsQuitModalOpen] = useState<boolean>(false);

  const answerLockRef = useRef<boolean>(false);
  const transitionTimerRef = useRef<number | null>(null);

  const clearTransitionTimer = useCallback(() => {
    if (transitionTimerRef.current !== null) {
      window.clearTimeout(transitionTimerRef.current);
      transitionTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;
    const absoluteOgImage = `${window.location.origin}/og-image.jpg`;

    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical && (!canonical.href || canonical.getAttribute('href')?.startsWith('/'))) {
      canonical.href = currentUrl;
    }

    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl && (!ogUrl.content || ogUrl.content.startsWith('/'))) {
      ogUrl.content = currentUrl;
    }

    const ogImg = document.querySelector<HTMLMetaElement>('meta[property="og:image"]');
    if (ogImg && ogImg.content.startsWith('/')) {
      ogImg.content = absoluteOgImage;
    }

    const twImg = document.querySelector<HTMLMetaElement>('meta[name="twitter:image"]');
    if (twImg && twImg.content.startsWith('/')) {
      twImg.content = absoluteOgImage;
    }

    return () => {
      clearTransitionTimer();
    };
  }, [clearTransitionTimer]);

  const handleStartNormalQuiz = useCallback(
    (categoryOverride: CategoryId | null = null) => {
      const targetCategory = categoryOverride || selectedCategory;
      if (!targetCategory) return;

      clearTransitionTimer();
      answerLockRef.current = false;

      const categoryQuestions = QUIZ_QUESTIONS.filter(
        (q) => q.category === targetCategory
      );

      setMode('normal');
      setSelectedCategory(targetCategory);
      setActiveQuestions(categoryQuestions);
      setCurrentQuestionIndex(0);
      setScore(0);
      setCombo(0);
      setMaxCombo(0);
      setCorrectCount(0);
      setWrongCount(0);
      setShowHint(false);
      setSelectedAnswer(null);
      setIsAnswerLocked(false);
      setRecordFlags({ isNewBestScore: false, isNewBestCombo: false });
      setScreen('quiz');
    },
    [selectedCategory, clearTransitionTimer]
  );

  const handleStartReviewQuiz = useCallback(() => {
    clearTransitionTimer();
    answerLockRef.current = false;

    const reviewQuestions = wrongAnswers
      .map((id) => QUIZ_QUESTIONS.find((q) => q.id === id))
      .filter((q): q is QuizQuestion => Boolean(q));

    if (reviewQuestions.length === 0) {
      setMode('review');
      setIsEmptyReviewStart(true);
      setScreen('reviewResult');
      return;
    }

    setMode('review');
    setIsEmptyReviewStart(false);
    setActiveQuestions(reviewQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setWrongCount(0);
    setShowHint(false);
    setSelectedAnswer(null);
    setIsAnswerLocked(false);
    setScreen('quiz');
  }, [wrongAnswers, clearTransitionTimer]);

  const handleSelectAnswer = useCallback(
    (optionNumber: number) => {
      if (answerLockRef.current || isAnswerLocked) return;
      const currentQuestion = activeQuestions[currentQuestionIndex];
      if (!currentQuestion) return;

      answerLockRef.current = true;
      setIsAnswerLocked(true);
      setSelectedAnswer(optionNumber);

      const isCorrect = optionNumber === currentQuestion.answer;

      const nextScore = isCorrect ? score + 10 : score;
      const nextCombo = isCorrect ? combo + 1 : 0;
      const nextMaxCombo = isCorrect ? Math.max(maxCombo, nextCombo) : maxCombo;
      const nextCorrectCount = isCorrect ? correctCount + 1 : correctCount;
      const nextWrongCount = isCorrect ? wrongCount : wrongCount + 1;

      if (isCorrect) {
        playCorrectGateSound(isMuted, nextCombo);
      } else {
        playWrongGateSound(isMuted);
      }

      setScore(nextScore);
      setCombo(nextCombo);
      setMaxCombo(nextMaxCombo);
      setCorrectCount(nextCorrectCount);
      setWrongCount(nextWrongCount);

      if (mode === 'normal') {
        if (!isCorrect) {
          setWrongAnswers((prev) => {
            if (prev.includes(currentQuestion.id)) return prev;
            const updated = [...prev, currentQuestion.id];
            safeSetItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(updated));
            return updated;
          });
        }
      } else if (mode === 'review') {
        if (isCorrect) {
          setWrongAnswers((prev) => {
            const updated = prev.filter((id) => id !== currentQuestion.id);
            safeSetItem(STORAGE_KEYS.WRONG_ANSWERS, JSON.stringify(updated));
            return updated;
          });
        }
      }

      clearTransitionTimer();
      transitionTimerRef.current = window.setTimeout(() => {
        const isLastQuestion = currentQuestionIndex + 1 >= activeQuestions.length;

        if (!isLastQuestion) {
          setCurrentQuestionIndex((prevIdx) => prevIdx + 1);
          setShowHint(false);
          setSelectedAnswer(null);
          setIsAnswerLocked(false);
          answerLockRef.current = false;
        } else {
          answerLockRef.current = false;
          setIsAnswerLocked(false);
          playFinishFanfareSound(isMuted);

          if (mode === 'normal') {
            let newBestScoreFlag = false;
            let newBestComboFlag = false;

            if (nextScore > bestScore) {
              setBestScore(nextScore);
              safeSetItem(STORAGE_KEYS.BEST_SCORE, String(nextScore));
              newBestScoreFlag = true;
            }

            if (nextMaxCombo > bestCombo) {
              setBestCombo(nextMaxCombo);
              safeSetItem(STORAGE_KEYS.BEST_COMBO, String(nextMaxCombo));
              newBestComboFlag = true;
            }

            setRecordFlags({
              isNewBestScore: newBestScoreFlag,
              isNewBestCombo: newBestComboFlag
            });
            setScreen('result');
          } else {
            setScreen('reviewResult');
          }
        }
      }, 1000);
    },
    [
      isAnswerLocked,
      activeQuestions,
      currentQuestionIndex,
      score,
      combo,
      maxCombo,
      correctCount,
      wrongCount,
      mode,
      bestScore,
      bestCombo,
      isMuted,
      clearTransitionTimer
    ]
  );

  const handleRequestGoHome = useCallback(() => {
    if (screen === 'quiz') {
      setIsQuitModalOpen(true);
      return;
    }
    clearTransitionTimer();
    answerLockRef.current = false;
    setScreen('home');
  }, [screen, clearTransitionTimer]);

  const handleConfirmQuit = useCallback(() => {
    clearTransitionTimer();
    answerLockRef.current = false;
    setIsQuitModalOpen(false);
    setActiveQuestions([]);
    setCurrentQuestionIndex(0);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setCorrectCount(0);
    setWrongCount(0);
    setShowHint(false);
    setSelectedAnswer(null);
    setIsAnswerLocked(false);
    setScreen('home');
  }, [clearTransitionTimer]);

  return (
    <div className="min-h-screen bg-[#f4f7f5] text-slate-800 flex flex-col selection:bg-emerald-200 selection:text-emerald-950">
      <Header
        bestScore={bestScore}
        bestCombo={bestCombo}
        isMuted={isMuted}
        onToggleMute={() => setIsMuted((prev) => !prev)}
        onLogoClick={handleRequestGoHome}
      />

      <div className="flex-1">
        {screen === 'home' && (
          <HomeScreen
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onStartQuiz={() => handleStartNormalQuiz()}
            onStartReview={handleStartReviewQuiz}
            wrongCount={wrongAnswers.length}
          />
        )}

        {screen === 'quiz' && (
          <QuizScreen
            mode={mode}
            categoryTitle={selectedCategory}
            questions={activeQuestions}
            currentIndex={currentQuestionIndex}
            score={score}
            combo={combo}
            showHint={showHint}
            selectedAnswer={selectedAnswer}
            isAnswerLocked={isAnswerLocked}
            isMuted={isMuted}
            onToggleHint={() => setShowHint((prev) => !prev)}
            onSelectAnswer={handleSelectAnswer}
            onRequestQuit={handleRequestGoHome}
          />
        )}

        {screen === 'result' && (
          <ResultScreen
            category={selectedCategory}
            score={score}
            correctCount={correctCount}
            wrongCount={wrongCount}
            maxCombo={maxCombo}
            isNewBestScore={recordFlags.isNewBestScore}
            isNewBestCombo={recordFlags.isNewBestCombo}
            totalWrongNoteCount={wrongAnswers.length}
            onRetryCategory={() => handleStartNormalQuiz(selectedCategory)}
            onStartReview={handleStartReviewQuiz}
            onGoHome={() => setScreen('home')}
          />
        )}

        {screen === 'reviewResult' && (
          <ReviewResultScreen
            reviewedCount={activeQuestions.length}
            solvedCount={correctCount}
            stillWrongCount={wrongCount}
            remainingWrongCount={wrongAnswers.length}
            isEmptyStart={isEmptyReviewStart}
            onRetryRemaining={handleStartReviewQuiz}
            onGoHome={() => setScreen('home')}
          />
        )}
      </div>

      <QuitConfirmModal
        isOpen={isQuitModalOpen}
        onConfirm={handleConfirmQuit}
        onCancel={() => setIsQuitModalOpen(false)}
      />
    </div>
  );
}
