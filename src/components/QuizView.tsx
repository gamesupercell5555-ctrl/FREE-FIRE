import { ArrowLeft, ArrowRight, Check } from 'lucide-react';
import { useState } from 'react';
import { QUIZ_QUESTIONS, QuizAnswers, QuizQuestionId } from '../data/quizData';

interface QuizViewProps {
  answers: QuizAnswers;
  currentIndex: number;
  onSelectAnswer: (questionId: QuizQuestionId, value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

export function QuizView({
  answers,
  currentIndex,
  onSelectAnswer,
  onNext,
  onBack,
}: QuizViewProps) {
  const [validationError, setValidationError] = useState(false);

  const question = QUIZ_QUESTIONS[currentIndex];
  const totalQuestions = QUIZ_QUESTIONS.length;
  const selectedValue = answers[question.id];
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);
  const isLastQuestion = currentIndex === totalQuestions - 1;

  const handleOptionSelect = (value: string) => {
    setValidationError(false);
    onSelectAnswer(question.id, value);
  };

  const handleContinueClick = () => {
    if (!selectedValue) {
      setValidationError(true);
      return;
    }
    setValidationError(false);
    onNext();
  };

  return (
    <section className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
      {/* Progress Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between gap-4 text-xs font-semibold sm:text-sm">
          <span className="font-mono tabular-nums text-orange-400">
            Pergunta {question.number} de {totalQuestions}
          </span>
          <span className="font-mono tabular-nums text-zinc-400">{progressPercent}% concluído</span>
        </div>
        <div
          className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-900"
          role="progressbar"
          aria-valuenow={progressPercent}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-200 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-2xl border border-white/10 bg-[#101016] p-5 sm:p-8">
        <h1
          className="font-display text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          {question.title}
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-base">
          {question.subtitle}
        </p>

        {/* Options Grid */}
        <div className="mt-6 grid grid-cols-1 gap-3" role="radiogroup" aria-label={question.title}>
          {question.options.map((option) => {
            const isSelected = selectedValue === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleOptionSelect(option.value)}
                className={`group flex min-h-[58px] w-full cursor-pointer items-center justify-between gap-4 rounded-xl border px-4 py-3.5 text-left transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:px-5 ${
                  isSelected
                    ? 'border-orange-500 bg-gradient-to-r from-red-600/15 to-orange-500/15 text-white'
                    : 'border-white/10 bg-[#15151E] text-zinc-200 hover:border-white/25 hover:bg-[#191924]'
                }`}
              >
                <div>
                  <span className="block text-sm font-bold sm:text-base">{option.label}</span>
                  <span className="mt-0.5 block text-xs text-zinc-400">{option.detail}</span>
                </div>

                <span
                  aria-hidden="true"
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md border transition-colors ${
                    isSelected
                      ? 'border-orange-500 bg-orange-500 text-white'
                      : 'border-white/20 bg-zinc-900 text-transparent group-hover:border-white/40'
                  }`}
                >
                  <Check className="h-4 w-4" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Inline Validation Feedback */}
        {validationError && (
          <p role="alert" className="mt-4 text-sm font-medium text-red-400">
            Selecciona uma opção antes de continuar para a próxima pergunta.
          </p>
        )}

        {/* Navigation Controls */}
        <div className="mt-8 flex flex-col-reverse gap-3 border-t border-white/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-zinc-900 px-5 py-3 text-sm font-semibold text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-400"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{currentIndex === 0 ? 'Voltar ao Início' : 'Voltar'}</span>
          </button>

          <button
            type="button"
            onClick={handleContinueClick}
            className={`inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-bold text-white transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 ${
              selectedValue
                ? 'bg-gradient-to-r from-red-600 to-orange-500 shadow-lg shadow-red-600/20 hover:brightness-110 active:scale-[0.98]'
                : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
            }`}
          >
            <span>{isLastQuestion ? 'Finalizar Análise' : 'Continuar'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
