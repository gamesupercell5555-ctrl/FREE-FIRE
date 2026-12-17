import {
  ArrowDown,
  BookOpen,
  Check,
  Crosshair,
  Download,
  Lock,
  Monitor,
  Printer,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Smartphone,
} from 'lucide-react';
import { useState } from 'react';
import { PRODUCT_PRICE_MT } from '../config/paymentConfig';
import { downloadPersonalizedEbookPdf } from '../utils/pdfGenerator';
import { PersonalizedPack } from '../utils/recommendationEngine';
import { CheckoutSection } from './CheckoutSection';
import { HudVisualPreview } from './HudVisualPreview';

interface EbookSectionProps {
  pack: PersonalizedPack;
  isPaid: boolean;
  onRestartQuiz: () => void;
}

type EbookTab = '1' | '2' | '3' | 'all' | 'download';

export function EbookSection({ pack, isPaid, onRestartQuiz }: EbookSectionProps) {
  const [activeTab, setActiveTab] = useState<EbookTab>('1');
  const [reticleError, setReticleError] = useState(false);
  const [hudImgError, setHudImgError] = useState(false);
  const [pdfFeedback, setPdfFeedback] = useState<string | null>(null);

  const handleDownloadPdf = () => {
    if (!isPaid) return;
    try {
      downloadPersonalizedEbookPdf(pack);
      setPdfFeedback('Documento PDF de 3 páginas descarregado com sucesso para consulta offline.');
      window.setTimeout(() => setPdfFeedback(null), 5000);
    } catch {
      setPdfFeedback('Não foi possível gerar o PDF automaticamente. Usa o botão Imprimir.');
    }
  };

  const handlePrint = () => {
    if (!isPaid) return;
    window.print();
  };

  const scrollToMobileCheckout = () => {
    document.getElementById('adquirir-pack')?.scrollIntoView({ behavior: 'smooth' });
  };

  const sensitivityRows = [
    {
      label: 'Geral',
      value: pack.sensitivity.geral,
      role: 'Movimentação da câmara livre e subida inicial da mira em curta distância.',
    },
    {
      label: 'Ponto Vermelho',
      value: pack.sensitivity.pontoVermelho,
      role: 'Mira sem zoom (Red Dot) para confrontos rápidos de curta/média distância.',
    },
    {
      label: 'Mira 2X',
      value: pack.sensitivity.mira2x,
      role: 'Acompanhamento de inimigos em corrida e trocação de média distância.',
    },
    {
      label: 'Mira 4X',
      value: pack.sensitivity.mira4x,
      role: 'Estabilidade e precisão em combates de média para longa distância.',
    },
    {
      label: 'Mira AWM',
      value: pack.sensitivity.miraAwm,
      role: 'Ajuste fino para disparos de sniper sem perder o alinhamento do alvo.',
    },
    {
      label: 'Olhadinha',
      value: pack.sensitivity.olhadinha,
      role: 'Velocidade de observação lateral enquanto manténs a corrida activa.',
    },
  ];

  // ============================================================================
  // LOCKED STATE (BEFORE PAYMENT CONFIRMATION)
  // Client does NOT receive sensitivity values, HUD values, e-book, or Download tab yet.
  // ============================================================================
  if (!isPaid) {
    return (
      <div className="pb-20 md:pb-0">
        <section className="mx-auto max-w-6xl px-4 pb-8 pt-8 sm:px-6 lg:pt-12">
          <div className="rounded-2xl border border-orange-500/35 bg-[#101016] p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
              <div>
                <p className="text-xs font-semibold tracking-wider text-orange-400">
                  Diagnóstico Concluído · {pack.profileTitle}
                </p>
                <h1
                  className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  A TUA CONFIGURAÇÃO ESTÁ PRONTA!
                </h1>
                <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Analisámos as tuas 10 respostas. Para proteger o pack personalizado, a sensibilidade calibrada, o HUD recomendado, o E-Book de 3 páginas e a aba de download são entregues imediatamente após a confirmação do pagamento móvel de {PRODUCT_PRICE_MT} MT.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={onRestartQuiz}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Refazer Quiz</span>
                </button>
                <button
                  type="button"
                  onClick={scrollToMobileCheckout}
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 text-xs font-extrabold text-white transition-all hover:brightness-110"
                >
                  <Lock className="h-4 w-4" />
                  <span>Pagar {PRODUCT_PRICE_MT} MT para Desbloquear</span>
                </button>
              </div>
            </div>

            {/* Verified Quiz Profile Summary (Non-sensitive overview) */}
            <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <div className="rounded-xl border border-white/10 bg-[#14141C] p-4">
                <span className="block text-[11px] text-zinc-400">Estilo Analisado</span>
                <span className="mt-1 block text-sm font-bold text-white">
                  {pack.answerLabels.playstyle}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#14141C] p-4">
                <span className="block text-[11px] text-zinc-400">Dispositivo</span>
                <span className="mt-1 block text-sm font-bold text-white">
                  {pack.answerLabels.device}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#14141C] p-4">
                <span className="block text-[11px] text-zinc-400">Pegada</span>
                <span className="mt-1 block text-sm font-bold text-white">
                  {pack.answerLabels.fingers}
                </span>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#14141C] p-4">
                <span className="block text-[11px] text-zinc-400">Versão do Jogo</span>
                <span className="mt-1 block text-sm font-bold text-white">
                  {pack.answerLabels.gameVersion}
                </span>
              </div>
            </div>

            {/* Locked Product Preview Cards */}
            <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
              {/* Locked Sensitivity */}
              <div className="rounded-xl border border-white/10 bg-[#0D0D13] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-orange-400">
                    Sensibilidade Calibrada
                  </span>
                  <Lock className="h-4 w-4 text-red-500" />
                </div>
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {['Geral', 'P. Vermelho', 'Mira 2X', 'Mira 4X', 'AWM', 'Olhadinha'].map((label) => (
                    <div
                      key={label}
                      className="rounded-lg border border-white/5 bg-[#15151E] p-2.5"
                    >
                      <span className="block text-[11px] text-zinc-400">{label}</span>
                      <span className="font-mono mt-0.5 block text-lg font-bold tracking-widest text-zinc-500 select-none">
                        •••
                      </span>
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-xs text-zinc-400">
                  Valores exactos (escala 0–200) desbloqueados após confirmação do pagamento.
                </p>
              </div>

              {/* Locked HUD & Graphics */}
              <div className="rounded-xl border border-white/10 bg-[#0D0D13] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-orange-400">
                    HUD, Botões e Gráficos
                  </span>
                  <Lock className="h-4 w-4 text-red-500" />
                </div>
                <div className="mt-4 space-y-2.5">
                  <div className="rounded-lg border border-white/5 bg-[#15151E] p-3">
                    <span className="text-xs font-semibold text-zinc-300">
                      Tamanho do Botão de Tiro &amp; Transparência
                    </span>
                    <span className="font-mono mt-1 block text-sm font-bold text-zinc-500 select-none">
                      Bloqueado · ••%
                    </span>
                  </div>
                  <div className="rounded-lg border border-white/5 bg-[#15151E] p-3">
                    <span className="text-xs font-semibold text-zinc-300">
                      Esquema Visual HUD &amp; Ajustes de FPS
                    </span>
                    <span className="font-mono mt-1 block text-sm font-bold text-zinc-500 select-none">
                      Disponível após pagamento
                    </span>
                  </div>
                </div>
              </div>

              {/* Locked E-Book + Download Tab */}
              <div className="rounded-xl border border-white/10 bg-[#0D0D13] p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-orange-400">
                    E-Book 3 Páginas &amp; Aba Download
                  </span>
                  <Lock className="h-4 w-4 text-red-500" />
                </div>
                <ul className="mt-4 space-y-2 text-xs text-zinc-300">
                  <li className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span>Página 1: Guia de Sensibilidade &amp; Tabela</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span>Página 2: HUD e Controlo (2 a 5 dedos)</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-zinc-500" />
                    <span>Página 3: Gráficos, Calibração e Dicas</span>
                  </li>
                  <li className="flex items-center gap-2 font-semibold text-orange-300">
                    <Lock className="h-3.5 w-3.5 shrink-0 text-orange-400" />
                    <span>Aba Download PDF: libertada apenas após pagamento</span>
                  </li>
                </ul>

                <button
                  type="button"
                  onClick={scrollToMobileCheckout}
                  className="mt-5 flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-orange-500/40 bg-orange-500/15 px-4 text-xs font-bold text-orange-300 transition-colors hover:bg-orange-500/25"
                >
                  <ArrowDown className="h-4 w-4" />
                  <span>Concluir Pagamento Móvel ({PRODUCT_PRICE_MT} MT)</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Mobile & Desktop Checkout */}
        <CheckoutSection
          hasCompletedQuiz={true}
          isPaid={false}
          profileLabel={pack.profileTitle}
        />

        {/* Compact Thumb-Zone Mobile Sticky Payment Bar (<= 15% viewport height) */}
        <div className="fixed bottom-0 left-0 right-0 z-30 border-t border-white/15 bg-[#0A0A0E]/95 px-4 py-2.5 backdrop-blur-md md:hidden">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0">
              <span className="block text-[11px] font-medium text-zinc-400">
                Pack Completo + Aba Download
              </span>
              <span className="font-display block text-lg font-extrabold leading-tight text-white">
                {PRODUCT_PRICE_MT} MT
              </span>
            </div>
            <button
              type="button"
              onClick={scrollToMobileCheckout}
              className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-xs font-extrabold text-white"
            >
              <Smartphone className="h-4 w-4" />
              <span>PAGAR NO TELEMÓVEL</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ============================================================================
  // UNLOCKED STATE (ONLY AFTER REAL PAYMENT CONFIRMATION)
  // Full Sensitivity, HUD, 3-page E-Book, AND dedicated Download Tab
  // ============================================================================
  const showPage1 = activeTab === '1' || activeTab === 'all';
  const showPage2 = activeTab === '2' || activeTab === 'all';
  const showPage3 = activeTab === '3' || activeTab === 'all';
  const showDownloadTab = activeTab === 'download';

  return (
    <div>
      {/* Personalized Diagnosis Summary */}
      <section className="no-print mx-auto max-w-6xl px-4 pb-10 pt-8 sm:px-6 lg:pt-12">
        <div className="rounded-2xl border border-orange-500/30 bg-[#101016] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 lg:flex-row lg:items-center">
            <div>
              <p className="text-xs font-semibold tracking-wider text-orange-400">
                Pagamento Confirmado · {pack.profileTitle}
              </p>
              <h1
                className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                style={{ textWrap: 'balance' }}
              >
                A TUA CONFIGURAÇÃO ESTÁ PRONTA!
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                {pack.profileSummary}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={onRestartQuiz}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 transition-colors hover:bg-zinc-800 hover:text-white"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Refazer Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('download')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2.5 text-xs font-bold text-white transition-all hover:brightness-110"
              >
                <Download className="h-4 w-4" />
                <span>Aba Download PDF</span>
              </button>
            </div>
          </div>

          {/* Key Personalized Metrics Grid */}
          <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
            {/* Sensitivity Summary */}
            <div className="rounded-xl border border-white/10 bg-[#15151E] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-400">Sensibilidade Inicial (0–200)</span>
                <Crosshair className="h-4 w-4 text-red-500" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                {sensitivityRows.map((item) => (
                  <div key={item.label} className="rounded-lg border border-white/5 bg-[#0D0D13] p-2.5">
                    <span className="block text-[11px] text-zinc-400">{item.label}</span>
                    <span className="font-mono mt-0.5 block text-xl font-bold tabular-nums text-white">
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {pack.calibrationRule}
              </p>
            </div>

            {/* HUD & Fingers Summary */}
            <div className="rounded-xl border border-white/10 bg-[#15151E] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-400">HUD e Dedos Recomendados</span>
                <Smartphone className="h-4 w-4 text-orange-400" />
              </div>
              <h2 className="font-display mt-3 text-2xl font-bold text-white">
                {pack.hud.recommendedFingers}
              </h2>
              <p className="mt-1 text-xs font-semibold text-zinc-300">
                Botão de Tiro: <span className="font-mono tabular-nums text-orange-400">{pack.hud.fireButtonSize}%</span> · Opacidade: {pack.hud.transparencyRange}
              </p>
              <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                {pack.hud.fingerReason}
              </p>
            </div>

            {/* Graphics Summary */}
            <div className="rounded-xl border border-white/10 bg-[#15151E] p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-orange-400">Ajustes Gráficos</span>
                <Monitor className="h-4 w-4 text-red-500" />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <div className="rounded-lg border border-white/5 bg-[#0D0D13] p-2.5">
                  <span className="block text-[11px] text-zinc-400">Gráficos</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.quality}</span>
                </div>
                <div className="rounded-lg border border-white/5 bg-[#0D0D13] p-2.5">
                  <span className="block text-[11px] text-zinc-400">FPS</span>
                  <span className="mt-0.5 block text-sm font-bold text-orange-400">{pack.graphics.fps}</span>
                </div>
                <div className="rounded-lg border border-white/5 bg-[#0D0D13] p-2.5">
                  <span className="block text-[11px] text-zinc-400">Alta Resolução</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.highRes}</span>
                </div>
                <div className="rounded-lg border border-white/5 bg-[#0D0D13] p-2.5">
                  <span className="block text-[11px] text-zinc-400">Sombra</span>
                  <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.shadow}</span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                {pack.graphics.rationale}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* E-BOOK SECTION (3 PAGES + UNLOCKED DOWNLOAD TAB) */}
      <section id="ebook-digital" className="mx-auto max-w-6xl px-4 pb-14 sm:px-6">
        {/* E-book Toolbar */}
        <div className="no-print mb-6 flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#0E0E14] p-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <BookOpen className="h-5 w-5 shrink-0 text-orange-400" />
            <div>
              <h2 className="font-display text-xl font-extrabold text-white">
                E-BOOK BRUTO AJUSTES SENSE
              </h2>
              <p className="text-xs text-zinc-400">
                Manual completo em 3 páginas + Aba Download PDF desbloqueada
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="flex flex-wrap items-center gap-1 rounded-lg bg-zinc-950 p-1">
              {(
                [
                  { id: '1', label: 'Página 1' },
                  { id: '2', label: 'Página 2' },
                  { id: '3', label: 'Página 3' },
                  { id: 'all', label: 'Ver Todas' },
                  { id: 'download', label: 'Download' },
                ] as { id: EbookTab; label: string }[]
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab.id === 'download' && <Download className="h-3.5 w-3.5" />}
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-white/15 bg-zinc-900 px-3 py-1.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Imprimir</span>
            </button>
          </div>
        </div>

        {/* Dedicated Unlocked Download Tab */}
        {showDownloadTab && (
          <div className="no-print rounded-2xl border border-orange-500/35 bg-[#101016] p-6 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-orange-400">
                  <ShieldCheck className="h-4 w-4" />
                  <span>Acesso Liberado · Consulta Offline</span>
                </div>
                <h2 className="font-display mt-2 text-3xl font-extrabold text-white sm:text-4xl">
                  DESCARREGAR O TEU E-BOOK E SENSIBILIDADE EM PDF
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  O teu documento PDF reúne todas as 3 páginas personalizadas com os valores exactos de sensibilidade, layout de HUD para {pack.hud.recommendedFingers}, ajustes gráficos ({pack.graphics.quality} / {pack.graphics.fps}) e dicas de treino para consultares offline a qualquer momento.
                </p>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row lg:shrink-0">
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-7 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-red-600/25 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  <Download className="h-5 w-5" />
                  <span>Descarregar PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[52px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-white/15 bg-zinc-900 px-5 py-3.5 text-sm font-semibold text-zinc-200 hover:bg-zinc-800"
                >
                  <Printer className="h-4 w-4" />
                  <span>Imprimir</span>
                </button>
              </div>
            </div>

            {pdfFeedback && (
              <div
                role="status"
                className="mt-5 flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-3 text-xs font-semibold text-orange-200"
              >
                <Check className="h-4 w-4 shrink-0 text-orange-400" />
                <span>{pdfFeedback}</span>
              </div>
            )}
          </div>
        )}

        {/* Pages Container */}
        <div className="space-y-8">
          {/* PÁGINA 1 — GUIA DE SENSIBILIDADE */}
          <article
            className={`ebook-page-print rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-10 ${
              showPage1 ? 'block' : 'hidden print:block'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
              <div>
                <p className="print-accent text-xs font-semibold tracking-wider text-orange-400">
                  BRUTO AJUSTES SENSE · Página 1 de 3
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  PÁGINA 1 — GUIA DE SENSIBILIDADE
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                Perfil: {pack.answerLabels.playstyle} · {pack.answerLabels.device}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-7">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    1. Onde encontrar as configurações de sensibilidade
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    No menu principal do Free Fire, toca no ícone da <strong>Roda Dentada (Definições)</strong> no canto superior direito do ecrã. No menu lateral esquerdo, selecciona a aba <strong>Sensibilidade</strong>. É aí que controlas as 6 barras responsáveis pela velocidade da câmara e da mira.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    2. Como ajustar cada opção correctamente
                  </h3>
                  <ul className="mt-2 space-y-2 text-sm leading-relaxed text-zinc-300">
                    <li>
                      <strong className="text-white">Geral:</strong> Controla o movimento livre da câmara e tem influência directa na força necessária para subir a mira sem zoom.
                    </li>
                    <li>
                      <strong className="text-white">Ponto Vermelho:</strong> Actua quando a mira está aberta sem lente (Red Dot) ou no ponto de assistência. Deve ficar ligeiramente abaixo ou próxima da Geral para não tremer.
                    </li>
                    <li>
                      <strong className="text-white">Mira 2X e Mira 4X:</strong> Regulam a velocidade de seguimento em alvos médios e distantes. Valores equilibrados evitam que o tiro salte por cima do inimigo.
                    </li>
                    <li>
                      <strong className="text-white">Mira AWM:</strong> Define o deslocamento fino na espingarda de precisão. Quanto maior o foco em sniper, mais responsiva pode ser.
                    </li>
                    <li>
                      <strong className="text-white">Olhadinha:</strong> Permite vigiar os lados e costas enquanto corres em campo aberto sem mudar a direcção da corrida.
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    3. Como testar no campo de treino e afinar valores
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Entra no <strong>Campo de Treino</strong> com as tuas duas armas favoritas. Testa disparos de 4 a 5 balas a curta, média e longa distância. Se a mira <strong>ficar presa no peito</strong>, aumenta o valor correspondente em 3 a 5 pontos. Se a mira <strong>passar acima da cabeça</strong>, reduz 3 a 5 pontos até encontrares o ponto firme.
                  </p>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="print-surface overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0E]">
                  {!reticleError ? (
                    <img
                      src="/src/assets/images/ebook_sensi_reticle_1797498104572.jpg"
                      alt="Diagrama de calibração de retícula e miras"
                      referrerPolicy="no-referrer"
                      onError={() => setReticleError(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-zinc-900 p-6">
                      <Crosshair className="h-10 w-10 text-orange-500" />
                    </div>
                  )}
                  <div className="p-4">
                    <p className="text-xs font-semibold text-orange-400">Regra de Ouro da Calibração</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                      Nunca alteres todas as barras ao mesmo tempo. Ajusta uma mira de cada vez, testa 10 disparos seguidos e valida em combate real antes de mexer novamente.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="font-display text-xl font-bold text-white">
                Tabela de Sensibilidade Inicial Recomendada (Escala 0–200)
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Valores iniciais de referência calculados a partir das tuas respostas. Caso o teu dispositivo utilize a escala antiga (0–100), divide os valores por 2.
              </p>

              <div className="print-surface mt-3 overflow-x-auto rounded-xl border border-white/10 bg-[#0B0B10]">
                <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5 text-xs font-bold text-orange-400">
                      <th className="px-4 py-3">Configuração</th>
                      <th className="px-4 py-3">Valor Recomendado</th>
                      <th className="px-4 py-3">Faixa de Adaptação</th>
                      <th className="px-4 py-3">Aplicação Prática</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10">
                    {sensitivityRows.map((row) => (
                      <tr key={row.label} className="hover:bg-white/[0.02]">
                        <td className="px-4 py-3 font-bold text-white">{row.label}</td>
                        <td className="font-mono px-4 py-3 text-base font-bold tabular-nums text-orange-400">
                          {row.value}
                        </td>
                        <td className="font-mono px-4 py-3 text-xs tabular-nums text-zinc-300">
                          {Math.max(0, row.value - 6)} – {Math.min(200, row.value + 6)}
                        </td>
                        <td className="px-4 py-3 text-xs text-zinc-300">{row.role}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                Nota importante: estes valores são referências iniciais para treino e podem precisar de adaptação conforme o tamanho do ecrã, película protectora, DPI do telemóvel e ritmo do jogador.
              </p>
            </div>

            {activeTab === '1' && (
              <div className="no-print mt-6 flex justify-end border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('2')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
                >
                  Avançar para Página 2 — HUD e Controlo
                </button>
              </div>
            )}
          </article>

          {/* PÁGINA 2 — HUD E CONTROLO */}
          <article
            className={`ebook-page-print rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-10 ${
              showPage2 ? 'block' : 'hidden print:block'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
              <div>
                <p className="print-accent text-xs font-semibold tracking-wider text-orange-400">
                  BRUTO AJUSTES SENSE · Página 2 de 3
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  PÁGINA 2 — HUD E CONTROLO
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                Recomendado: {pack.hud.recommendedFingers}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="space-y-5 lg:col-span-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    1. Como personalizar o HUD sem perder o antigo
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    Vai a <strong>Definições &gt; Controlos &gt; HUD Personalizado</strong>. Usa um dos espaços de preset secundários (Preset 2) para testar novas posições sem apagar o teu layout actual. Assim podes voltar atrás rapidamente se precisares.
                  </p>
                </div>

                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    2. Posicionamento dos botões essenciais
                  </h3>
                  <div className="mt-3 space-y-2.5">
                    {pack.hud.buttonPlacements.map((btn) => (
                      <div
                        key={btn.control}
                        className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-white">{btn.control}</span>
                          <span className="font-mono text-xs font-bold tabular-nums text-orange-400">
                            {btn.size}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-300">{btn.position}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-5 lg:col-span-6">
                <HudVisualPreview hud={pack.hud} />

                <div className="print-surface overflow-hidden rounded-xl border border-white/10 bg-[#0A0A0E]">
                  {!hudImgError ? (
                    <img
                      src="/src/assets/images/ebook_hud_ergonomics_1797498107824.jpg"
                      alt="Zonas ergonómicas de toque em telemóvel gaming"
                      referrerPolicy="no-referrer"
                      onError={() => setHudImgError(true)}
                      className="aspect-[4/3] w-full object-cover"
                    />
                  ) : (
                    <div className="flex aspect-[4/3] items-center justify-center bg-zinc-900 p-6">
                      <Sliders className="h-10 w-10 text-orange-500" />
                    </div>
                  )}
                  <div className="p-4">
                    <h4 className="text-sm font-bold text-white">
                      Tamanho, Transparência e Conforto dos Dedos
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      Segura o telemóvel de forma natural e fecha os olhos por um segundo: onde os teus polegares e indicadores pousarem sem esforço é a posição exacta onde deves colocar o botão de tiro e o analógico. Usa <strong>{pack.hud.transparencyRange}</strong> para manter a visão do mapa limpa.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-5">
                <h3 className="font-display text-xl font-bold text-white">
                  Diferenças entre 2, 3, 4 e 5 Dedos
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                  <li>
                    <strong className="text-white">2 Dedos:</strong> Confortável, zero tensão nos punhos e rápida adaptação. Exige precisão do polegar direito para alternar tiro, mira e gelo.
                  </li>
                  <li>
                    <strong className="text-white">3 Dedos:</strong> Um indicador assume o botão de agachar, saltar ou gelo, deixando o polegar direito livre para puxar a mira.
                  </li>
                  <li>
                    <strong className="text-white">4 Dedos:</strong> Separação total entre movimentação, mira, agachamento e tiro em simultâneo. Alta velocidade em trocações fechadas.
                  </li>
                  <li>
                    <strong className="text-white">5 Dedos:</strong> Máxima independência para troca rápida de armas e cobertura instantânea, recomendada apenas após dominar 4 dedos.
                  </li>
                </ul>
              </div>

              <div className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-5">
                <h3 className="font-display text-xl font-bold text-white">
                  HUD por Estilo de Jogo
                </h3>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                  <li>
                    <strong className="text-white">Agressivo (Rush):</strong> Botão de gelo, agachar e salto próximos aos indicadores ou polegar esquerdo para defesa imediata após o tiro.
                  </li>
                  <li>
                    <strong className="text-white">Equilibrado:</strong> Espaço vertical amplo acima do botão de tiro ({pack.hud.fireButtonSize}%) e botão de mira alinhado com o polegar direito.
                  </li>
                  <li>
                    <strong className="text-white">Defensivo:</strong> Foco em botões de cura, mira e agachamento bem acessíveis para segurar posição e controlar rotações.
                  </li>
                  <li>
                    <strong className="text-white">Sniper:</strong> Botão de troca rápida de arma e mira em lados opostos para disparar, trocar e reposicionar num único ritmo.
                  </li>
                </ul>
              </div>
            </div>

            {activeTab === '2' && (
              <div className="no-print mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
                <button
                  type="button"
                  onClick={() => setActiveTab('1')}
                  className="min-h-[44px] cursor-pointer rounded-xl border border-white/15 bg-zinc-900 px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
                >
                  Voltar à Página 1
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('3')}
                  className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-5 py-2.5 text-xs font-bold text-white hover:brightness-110"
                >
                  Avançar para Página 3 — Ajustes e PDF
                </button>
              </div>
            )}
          </article>

          {/* PÁGINA 3 — AJUSTES E RECOMENDAÇÕES */}
          <article
            className={`ebook-page-print rounded-2xl border border-white/10 bg-[#101016] p-6 sm:p-10 ${
              showPage3 ? 'block' : 'hidden print:block'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-5">
              <div>
                <p className="print-accent text-xs font-semibold tracking-wider text-orange-400">
                  BRUTO AJUSTES SENSE · Página 3 de 3
                </p>
                <h2 className="font-display mt-1 text-3xl font-extrabold text-white sm:text-4xl">
                  PÁGINA 3 — AJUSTES E RECOMENDAÇÕES
                </h2>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                Versão: {pack.answerLabels.gameVersion}
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-5 lg:col-span-6">
                <h3 className="font-display text-xl font-bold text-white">
                  1. Como configurar gráficos e desempenho
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                  Em <strong>Definições &gt; Gráficos</strong>, a prioridade absoluta deve ser a estabilidade de fotogramas (FPS). Quedas de FPS durante o tiroteio quebram a linearidade do arrasto no ecrã.
                </p>

                <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  <div className="rounded-lg border border-white/10 bg-[#13131A] p-3">
                    <span className="block text-[11px] text-zinc-400">Gráficos</span>
                    <span className="mt-0.5 block text-sm font-bold text-orange-400">{pack.graphics.quality}</span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#13131A] p-3">
                    <span className="block text-[11px] text-zinc-400">FPS</span>
                    <span className="mt-0.5 block text-sm font-bold text-orange-400">{pack.graphics.fps}</span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#13131A] p-3">
                    <span className="block text-[11px] text-zinc-400">Sombra</span>
                    <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.shadow}</span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#13131A] p-3">
                    <span className="block text-[11px] text-zinc-400">Alta Res.</span>
                    <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.highRes}</span>
                  </div>
                  <div className="rounded-lg border border-white/10 bg-[#13131A] p-3">
                    <span className="block text-[11px] text-zinc-400">Filtro</span>
                    <span className="mt-0.5 block text-sm font-bold text-white">{pack.graphics.filter}</span>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">{pack.graphics.rationale}</p>
              </div>

              <div className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-5 lg:col-span-6">
                <h3 className="font-display text-xl font-bold text-white">
                  2. Corrigir sensibilidade rápida ou lenta demais
                </h3>
                <div className="mt-3 space-y-3 text-sm leading-relaxed text-zinc-300">
                  <div>
                    <p className="font-bold text-white">Se a mira estiver demasiado rápida:</p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Os tiros passam por cima da cabeça ou a câmara treme ao acompanhar inimigos. Reduz 4 pontos na mira afectada, faz arrastos mais curtos e evita movimentos bruscos no botão de disparo.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-white">Se a mira estiver demasiado lenta:</p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      A mira trava no peito e o dedo chega ao limite do ecrã sem alcançar a cabeça. Aumenta 4 a 6 pontos na Geral/Ponto Vermelho e verifica se o botão de tiro tem espaço livre por cima.
                    </p>
                  </div>
                  <div>
                    <p className="font-bold text-white">Protocolo de teste de 15 minutos:</p>
                    <p className="mt-0.5 text-xs text-zinc-300">
                      Dedica 5 minutos a alvos próximos, 5 minutos a média distância com Red Dot/2X e 5 minutos em alvos em movimento com 4X antes de entrares em ranqueadas.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h3 className="font-display text-xl font-bold text-white">
                3. Recomendações práticas para melhorar precisão e controlo
              </h3>
              <div className="mt-3 grid grid-cols-1 gap-4 md:grid-cols-3">
                {pack.tips.map((tip, index) => (
                  <div
                    key={tip.title}
                    className="print-surface rounded-xl border border-white/10 bg-[#0B0B10] p-4"
                  >
                    <span className="font-mono text-xs font-bold text-orange-400">
                      0{index + 1}.
                    </span>
                    <h4 className="mt-1 text-sm font-bold text-white">{tip.title}</h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                      {tip.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-red-500/40 bg-gradient-to-r from-red-700/30 via-red-600/20 to-orange-600/30 p-6 text-center">
              <p className="font-display text-xl font-extrabold tracking-wide text-white sm:text-2xl">
                &ldquo;UMA BOA MIRA COMEÇA COM UMA BOA CONFIGURAÇÃO. TREINA, AJUSTA E EVOLUI!&rdquo;
              </p>
            </div>

            <div className="no-print mt-6 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
              <div>
                <p className="text-sm font-bold text-white">
                  Leva o teu guia personalizado contigo
                </p>
                <p className="text-xs text-zinc-400">
                  Gera o PDF de 3 páginas estilizado com as tuas respostas para consultar offline no telemóvel.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {activeTab === '3' && (
                  <button
                    type="button"
                    onClick={() => setActiveTab('2')}
                    className="min-h-[46px] cursor-pointer rounded-xl border border-white/15 bg-zinc-900 px-4 py-2.5 text-xs font-semibold text-zinc-200 hover:bg-zinc-800"
                  >
                    Voltar à Página 2
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2.5 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-red-600/25 transition-all duration-150 hover:brightness-110 active:scale-[0.98]"
                >
                  <Download className="h-4 w-4" />
                  <span>Descarregar PDF</span>
                </button>
              </div>
            </div>

            {pdfFeedback && (
              <div
                role="status"
                className="no-print mt-4 flex items-center gap-2 rounded-lg border border-orange-500/40 bg-orange-500/10 px-4 py-2.5 text-xs font-semibold text-orange-200"
              >
                <Check className="h-4 w-4 shrink-0 text-orange-400" />
                <span>{pdfFeedback}</span>
              </div>
            )}
          </article>
        </div>
      </section>
    </div>
  );
}
