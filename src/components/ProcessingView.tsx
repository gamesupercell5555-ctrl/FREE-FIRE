import { Check, Crosshair } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROCESSING_STEPS } from '../data/quizData';

interface ProcessingViewProps {
  onComplete: () => void;
}

export function ProcessingView({ onComplete }: ProcessingViewProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const stepInterval = window.setInterval(() => {
      setActiveStepIndex((prev) => {
        if (prev < PROCESSING_STEPS.length - 1) {
          return prev + 1;
        }
        return prev;
      });
    }, 680);

    const readyTimer = window.setTimeout(() => {
      setIsReady(true);
    }, 3600);

    const completeTimer = window.setTimeout(() => {
      onComplete();
    }, 4400);

    return () => {
      window.clearInterval(stepInterval);
      window.clearTimeout(readyTimer);
      window.clearTimeout(completeTimer);
    };
  }, [onComplete]);

  const progress = isReady
    ? 100
    : Math.min(95, Math.round(((activeStepIndex + 1) / PROCESSING_STEPS.length) * 95));

  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-12 sm:px-6">
      <div className="w-full rounded-2xl border border-white/10 bg-[#101016] p-6 text-center sm:p-10">
        {/* Tactical Scanner Reticle */}
        <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
          <div
            className={`absolute inset-0 rounded-full border-2 border-dashed border-orange-500/50 transition-transform duration-500 ${
              isReady ? 'scale-105 border-orange-400' : 'animate-spin'
            }`}
            style={{ animationDuration: '6s' }}
          />
          <div className="flex h-16 w-16 items-center justify-center rounded-full border border-red-500/40 bg-gradient-to-br from-red-600/20 to-orange-500/20">
            {isReady ? (
              <Check className="h-8 w-8 text-orange-400" />
            ) : (
              <Crosshair className="h-8 w-8 text-red-500" />
            )}
          </div>
        </div>

        <h1
          className="font-display mt-6 text-2xl font-extrabold tracking-tight text-white sm:text-4xl"
          style={{ textWrap: 'balance' }}
        >
          {isReady
            ? 'A TUA CONFIGURAÇÃO ESTÁ PRONTA!'
            : 'ESTAMOS A ANALISAR O TEU ESTILO DE JOGO...'}
        </h1>

        <p className="mt-2 font-mono text-sm tabular-nums text-orange-400">
          {progress}% concluído
        </p>

        {/* Progress Bar */}
        <div className="mx-auto mt-4 h-2 w-full max-w-md overflow-hidden rounded-full bg-zinc-900">
          <div
            className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Dynamic Processing Steps */}
        <div className="mx-auto mt-7 max-w-md space-y-2.5 text-left">
          {PROCESSING_STEPS.map((phrase, idx) => {
            const done = isReady || idx < activeStepIndex;
            const current = !isReady && idx === activeStepIndex;
            return (
              <div
                key={phrase}
                className={`flex items-center gap-3 rounded-lg border px-3.5 py-2.5 text-sm transition-colors ${
                  current
                    ? 'border-orange-500/60 bg-orange-500/10 text-white'
                    : done
                      ? 'border-white/10 bg-[#15151D] text-zinc-200'
                      : 'border-white/5 bg-[#0C0C11] text-zinc-500'
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded text-xs font-bold ${
                    done
                      ? 'bg-orange-500 text-white'
                      : current
                        ? 'bg-red-600 text-white'
                        : 'bg-zinc-800 text-zinc-500'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" /> : idx + 1}
                </span>
                <span className="font-medium">{phrase}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
