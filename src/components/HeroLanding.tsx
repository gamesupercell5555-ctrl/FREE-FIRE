import { ArrowRight, BookOpen, Crosshair, Sliders, Smartphone } from 'lucide-react';
import { useState } from 'react';
import { CheckoutSection } from './CheckoutSection';

interface HeroLandingProps {
  hasSavedAnswers: boolean;
  onStartQuiz: () => void;
  onResumeQuiz: () => void;
}

export function HeroLanding({
  hasSavedAnswers,
  onStartQuiz,
  onResumeQuiz,
}: HeroLandingProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const [coverImgError, setCoverImgError] = useState(false);

  return (
    <main id="inicio">
      {/* Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-8 sm:px-6 lg:pb-16 lg:pt-14">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Primary Proposition & CTA */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-orange-400">
              BRUTO AJUSTES SENSE · Android &amp; iPhone · Free Fire &amp; MAX
            </p>

            <h1
              className="font-display mt-3 max-w-2xl text-4xl font-extrabold leading-[1.02] tracking-tight text-white sm:text-5xl lg:text-6xl"
              style={{ textWrap: 'balance' }}
            >
              ESTÁ NA HORA DE MELHORAR A TUA MIRA!
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
              Descobre configurações de sensibilidade, HUD e ajustes recomendados para elevar o teu desempenho no Free Fire.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 via-red-500 to-orange-500 px-7 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-red-600/25 transition-all duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:text-base"
              >
                <span>COMEÇAR AGORA</span>
                <ArrowRight className="h-5 w-5" />
              </button>

              {hasSavedAnswers && (
                <button
                  type="button"
                  onClick={onResumeQuiz}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center whitespace-nowrap rounded-xl border border-white/15 bg-zinc-900/80 px-5 py-3.5 text-sm font-semibold text-zinc-200 transition-colors hover:border-orange-500/50 hover:text-white"
                >
                  Continuar Diagnóstico Guardado
                </button>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
              <span>10 perguntas rápidas</span>
              <span aria-hidden="true">·</span>
              <span>Análise do teu dispositivo</span>
              <span aria-hidden="true">·</span>
              <span>E-Book em 3 páginas + PDF</span>
            </div>
          </div>

          {/* Right Column: Hero Tactical Visual */}
          <div className="lg:col-span-5">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-[#101016]">
              {!heroImgError ? (
                <img
                  src="/src/assets/images/hero_bruto_aim_1797498105194.jpg"
                  alt="Telemóvel gaming em superfície escura com retícula tática luminosa"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="h-full w-full object-cover lg:h-full"
                />
              ) : (
                <div className="flex h-full min-h-[280px] flex-col items-center justify-center bg-gradient-to-br from-zinc-950 via-red-950/30 to-zinc-950 p-6 text-center">
                  <Crosshair className="h-12 w-12 text-orange-500" />
                  <p className="font-display mt-3 text-xl font-bold text-white">
                    CALIBRAÇÃO TÁTICA DE MIRA
                  </p>
                </div>
              )}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070709] via-transparent to-transparent"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 text-xs text-zinc-200">
                <span className="font-semibold text-white">Diagnóstico + Guia Prático</span>
                <span className="font-mono tabular-nums text-orange-400">Pack Completo · 50 MT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Mechanism Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-white/10 bg-[#101015] p-5">
            <Sliders className="h-5 w-5 text-orange-400" />
            <h2 className="font-display mt-3 text-xl font-bold text-white">
              01. Diagnóstico Real
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Responde a 10 perguntas sobre estilo de jogo, dificuldade, dedos e telemóvel.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101015] p-5">
            <Crosshair className="h-5 w-5 text-red-500" />
            <h2 className="font-display mt-3 text-xl font-bold text-white">
              02. Sensibilidade Inicial
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Valores base para Geral, Ponto Vermelho, 2X, 4X, AWM e Olhadinha prontos a testar.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101015] p-5">
            <Smartphone className="h-5 w-5 text-orange-400" />
            <h2 className="font-display mt-3 text-xl font-bold text-white">
              03. HUD e Ergonomia
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Posição de botões, tamanho do disparo e adaptação para 2, 3, 4 ou 5 dedos.
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#101015] p-5">
            <BookOpen className="h-5 w-5 text-red-500" />
            <h2 className="font-display mt-3 text-xl font-bold text-white">
              04. E-Book em 3 Páginas
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
              Manual directo com tabela de treino, gráficos e botão para descarregar PDF.
            </p>
          </div>
        </div>
      </section>

      {/* E-Book Content Preview Section */}
      <section id="ebook-preview" className="border-t border-white/10 bg-[#0B0B10] py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-[#121218]">
                {!coverImgError ? (
                  <img
                    src="/src/assets/images/ebook_cover_bruto_1797498104461.jpg"
                    alt="Capa do e-book BRUTO AJUSTES SENSE com retícula vermelha e laranja"
                    referrerPolicy="no-referrer"
                    onError={() => setCoverImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center p-8 text-center">
                    <BookOpen className="h-12 w-12 text-orange-500" />
                    <p className="font-display mt-3 text-2xl font-extrabold text-white">
                      E-BOOK BRUTO AJUSTES SENSE
                    </p>
                  </div>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent"
                />
                <div className="absolute bottom-5 left-5 right-5">
                  <p className="text-xs font-semibold text-orange-400">Manual Digital · 3 Páginas</p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-white">
                    BRUTO AJUSTES SENSE
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div>
                <p className="text-xs font-semibold tracking-wider text-orange-400">
                  O que vais receber após as 10 perguntas
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                  UM GUIA PRÁTICO EM 3 PÁGINAS FEITO PARA O TEU ESTILO
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Em vez de copiares números aleatórios que não funcionam no teu telemóvel, respondes ao diagnóstico e recebes recomendações coerentes com a tua pegada, versão do jogo e dificuldade principal.
                </p>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    Página 1 · Guia de Sensibilidade
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Onde encontrar os ajustes, como calibrar Geral, Ponto Vermelho, 2X, 4X, AWM e Olhadinha, rotina no campo de treino e tabela inicial de referência.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    Página 2 · HUD e Controlo
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Diferenças reais entre 2, 3, 4 e 5 dedos, posicionamento de tiro, mira, movimentação e agachamento, mais tamanho e transparência ideais.
                  </p>
                </div>

                <div className="rounded-xl border border-white/10 bg-[#121218] p-4">
                  <h3 className="font-display text-lg font-bold text-white">
                    Página 3 · Ajustes, Gráficos e PDF Offline
                  </h3>
                  <p className="mt-1 text-sm text-zinc-400">
                    Configuração gráfica para desempenho, correcção de mira rápida ou lenta, dicas específicas para o teu estilo e download em PDF limpo.
                  </p>
                </div>
              </div>

              <div className="pt-1">
                <button
                  type="button"
                  onClick={onStartQuiz}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3 text-sm font-bold text-white transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
                >
                  <span>Responder às 10 Perguntas Agora</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Pricing & Prepared Payment Integration */}
      <CheckoutSection hasCompletedQuiz={false} onStartQuiz={onStartQuiz} />
    </main>
  );
}
