import { useCallback, useEffect, useMemo, useState } from 'react';
import { CheckoutSection } from './components/CheckoutSection';
import { EbookSection } from './components/EbookSection';
import { HeroLanding } from './components/HeroLanding';
import { AppView, Navbar } from './components/Navbar';
import { ProcessingView } from './components/ProcessingView';
import { QuizView } from './components/QuizView';
import { checkPaymentReturnFromUrl } from './config/paymentConfig';
import { QUIZ_QUESTIONS, QuizAnswers, QuizQuestionId } from './data/quizData';
import { generatePersonalizedPack } from './utils/recommendationEngine';

const STORAGE_ANSWERS_KEY = 'bruto_ajustes_sense_answers_v1';
const STORAGE_COMPLETED_KEY = 'bruto_ajustes_sense_completed_v1';
const STORAGE_PAID_KEY = 'bruto_ajustes_sense_paid_v1';

function loadSavedAnswers(): QuizAnswers {
  try {
    const raw = window.localStorage.getItem(STORAGE_ANSWERS_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? (parsed as QuizAnswers) : {};
  } catch {
    return {};
  }
}

function loadFlag(key: string): boolean {
  try {
    return window.localStorage.getItem(key) === 'true';
  } catch {
    return false;
  }
}

export default function App() {
  const [answers, setAnswers] = useState<QuizAnswers>(() => loadSavedAnswers());
  const [hasCompletedQuiz, setHasCompletedQuiz] = useState<boolean>(() => {
    const saved = loadSavedAnswers();
    const allAnswered = QUIZ_QUESTIONS.every((q) => Boolean(saved[q.id]));
    return loadFlag(STORAGE_COMPLETED_KEY) && allAnswered;
  });
  const [isPaid, setIsPaid] = useState<boolean>(() => loadFlag(STORAGE_PAID_KEY));
  const [currentView, setCurrentView] = useState<AppView>('landing');
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);

  // Check for real payment gateway confirmation on redirect return
  useEffect(() => {
    const { confirmed } = checkPaymentReturnFromUrl();
    if (confirmed) {
      setIsPaid(true);
      try {
        window.localStorage.setItem(STORAGE_PAID_KEY, 'true');
      } catch {
        // Ignore storage error
      }
      const saved = loadSavedAnswers();
      const allAnswered = QUIZ_QUESTIONS.every((q) => Boolean(saved[q.id]));
      if (allAnswered) {
        setHasCompletedQuiz(true);
        setCurrentView('results');
      }
      // Clean sensitive query params from URL bar
      const cleanUrl = window.location.pathname + window.location.hash;
      window.history.replaceState({}, document.title, cleanUrl);
    }
  }, []);

  // Persist answers in localStorage automatically during the quiz
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_ANSWERS_KEY, JSON.stringify(answers));
    } catch {
      // Ignore storage quota errors
    }
  }, [answers]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMPLETED_KEY, String(hasCompletedQuiz));
    } catch {
      // Ignore storage quota errors
    }
  }, [hasCompletedQuiz]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_PAID_KEY, String(isPaid));
    } catch {
      // Ignore storage quota errors
    }
  }, [isPaid]);

  const hasSavedPartialAnswers = useMemo(() => {
    return Object.keys(answers).length > 0 && !hasCompletedQuiz;
  }, [answers, hasCompletedQuiz]);

  const personalizedPack = useMemo(() => {
    return generatePersonalizedPack(answers);
  }, [answers]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateLanding = (sectionId?: string) => {
    setCurrentView('landing');
    if (sectionId) {
      window.setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      scrollToTop();
    }
  };

  const handleStartNewQuiz = () => {
    setCurrentQuestionIndex(0);
    setCurrentView('quiz');
    scrollToTop();
  };

  const handleResumeQuiz = () => {
    const firstUnanswered = QUIZ_QUESTIONS.findIndex((q) => !answers[q.id]);
    setCurrentQuestionIndex(firstUnanswered >= 0 ? firstUnanswered : 0);
    setCurrentView('quiz');
    scrollToTop();
  };

  const handleRestartQuiz = () => {
    setAnswers({});
    setHasCompletedQuiz(false);
    setCurrentQuestionIndex(0);
    setCurrentView('quiz');
    scrollToTop();
  };

  const handleSelectAnswer = (questionId: QuizQuestionId, value: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: value,
    }));
  };

  const handleQuizNext = () => {
    if (currentQuestionIndex < QUIZ_QUESTIONS.length - 1) {
      setCurrentQuestionIndex((prev) => prev + 1);
      scrollToTop();
    } else {
      setCurrentView('processing');
      scrollToTop();
    }
  };

  const handleQuizBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex((prev) => prev - 1);
      scrollToTop();
    } else {
      setCurrentView('landing');
      scrollToTop();
    }
  };

  const handleProcessingComplete = useCallback(() => {
    setHasCompletedQuiz(true);
    setCurrentView('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleViewResults = () => {
    setCurrentView('results');
    scrollToTop();
  };

  return (
    <div className="min-h-screen bg-[#070709] text-zinc-100">
      <Navbar
        currentView={currentView}
        hasCompletedQuiz={hasCompletedQuiz}
        isPaid={isPaid}
        onNavigateLanding={handleNavigateLanding}
        onStartQuiz={handleStartNewQuiz}
        onViewResults={handleViewResults}
      />

      {currentView === 'landing' && (
        <HeroLanding
          hasSavedAnswers={hasSavedPartialAnswers}
          onStartQuiz={handleStartNewQuiz}
          onResumeQuiz={handleResumeQuiz}
        />
      )}

      {currentView === 'quiz' && (
        <main>
          <QuizView
            answers={answers}
            currentIndex={currentQuestionIndex}
            onSelectAnswer={handleSelectAnswer}
            onNext={handleQuizNext}
            onBack={handleQuizBack}
          />
          <CheckoutSection
            hasCompletedQuiz={hasCompletedQuiz}
            isPaid={isPaid}
            onStartQuiz={handleStartNewQuiz}
          />
        </main>
      )}

      {currentView === 'processing' && (
        <main>
          <ProcessingView onComplete={handleProcessingComplete} />
        </main>
      )}

      {currentView === 'results' && (
        <main>
          <EbookSection
            pack={personalizedPack}
            isPaid={isPaid}
            onRestartQuiz={handleRestartQuiz}
          />
        </main>
      )}

      <footer className="no-print border-t border-white/10 bg-[#050507] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left">
          <div>
            <p className="font-display text-lg font-extrabold tracking-wider text-white">
              BRUTO AJUSTES SENSE
            </p>
            <p className="mt-0.5 text-xs text-zinc-500">
              Plataforma independente de configuração de sensibilidade e HUD para Free Fire. Sem afiliação oficial com a Garena.
            </p>
          </div>
          <p className="text-xs text-zinc-500">
            Pack Digital · 50 MT (50 Meticais)
          </p>
        </div>
      </footer>
    </div>
  );
}
