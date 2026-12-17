import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export type AppView = 'landing' | 'quiz' | 'processing' | 'results';

interface NavbarProps {
  currentView: AppView;
  hasCompletedQuiz: boolean;
  isPaid: boolean;
  onNavigateLanding: (sectionId?: string) => void;
  onStartQuiz: () => void;
  onViewResults: () => void;
}

export function Navbar({
  currentView,
  hasCompletedQuiz,
  isPaid,
  onNavigateLanding,
  onStartQuiz,
  onViewResults,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="no-print sticky top-0 z-40 border-b border-white/10 bg-[#070709]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3 sm:px-6">
        {/* Zone 1: Single clean wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick(() => onNavigateLanding())}
          className="font-display cursor-pointer whitespace-nowrap shrink-0 text-left text-xl font-extrabold tracking-wider text-white transition-colors hover:text-orange-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange-500 sm:text-2xl"
        >
          BRUTO AJUSTES SENSE
        </button>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-6 text-sm font-medium text-zinc-300 md:flex"
        >
          <button
            type="button"
            onClick={() => onNavigateLanding('inicio')}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              currentView === 'landing' ? 'text-white' : ''
            }`}
          >
            Início
          </button>
          <button
            type="button"
            onClick={onStartQuiz}
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              currentView === 'quiz' ? 'text-orange-400' : ''
            }`}
          >
            Diagnóstico
          </button>
          <button
            type="button"
            onClick={() =>
              hasCompletedQuiz ? onViewResults() : onNavigateLanding('ebook-preview')
            }
            className={`cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white ${
              currentView === 'results' ? 'text-orange-400' : ''
            }`}
          >
            Guia E-Book
          </button>
          <button
            type="button"
            onClick={() =>
              currentView === 'results'
                ? document
                    .getElementById(isPaid ? 'ebook-digital' : 'adquirir-pack')
                    ?.scrollIntoView({ behavior: 'smooth' })
                : onNavigateLanding('adquirir-pack')
            }
            className="cursor-pointer whitespace-nowrap shrink-0 transition-colors hover:text-white"
          >
            {isPaid ? 'Meu Pack' : 'Adquirir Pack'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          {hasCompletedQuiz && currentView !== 'results' ? (
            <button
              type="button"
              onClick={onViewResults}
              className="hidden min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-xs font-bold tracking-wide text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:inline-flex"
            >
              Ver Resultado
            </button>
          ) : (
            <button
              type="button"
              onClick={
                currentView === 'results'
                  ? () =>
                      document
                        .getElementById(isPaid ? 'ebook-digital' : 'adquirir-pack')
                        ?.scrollIntoView({ behavior: 'smooth' })
                  : onStartQuiz
              }
              className="hidden min-h-[40px] cursor-pointer items-center justify-center whitespace-nowrap shrink-0 rounded-lg bg-gradient-to-r from-red-600 to-orange-500 px-4 py-2 text-xs font-bold tracking-wide text-white transition-transform duration-150 hover:brightness-110 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 sm:inline-flex"
            >
              {currentView === 'results'
                ? isPaid
                  ? 'Aceder ao E-Book'
                  : 'Pagar — 50 MT'
                : 'Começar Agora'}
            </button>
          )}

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex min-h-[44px] min-w-[44px] cursor-pointer items-center justify-center rounded-lg border border-white/10 bg-zinc-900 text-zinc-200 transition-colors hover:bg-zinc-800 md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Compact Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-white/10 bg-[#0B0B0F] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => handleLinkClick(() => onNavigateLanding('inicio'))}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Início
            </button>
            <button
              type="button"
              onClick={() => handleLinkClick(onStartQuiz)}
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Diagnóstico (10 Perguntas)
            </button>
            <button
              type="button"
              onClick={() =>
                handleLinkClick(() =>
                  hasCompletedQuiz ? onViewResults() : onNavigateLanding('ebook-preview')
                )
              }
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Guia E-Book
            </button>
            <button
              type="button"
              onClick={() =>
                handleLinkClick(() =>
                  currentView === 'results'
                    ? document.getElementById('adquirir-pack')?.scrollIntoView({ behavior: 'smooth' })
                    : onNavigateLanding('adquirir-pack')
                )
              }
              className="flex min-h-[44px] items-center rounded-lg px-3 text-left text-sm font-medium text-zinc-200 hover:bg-white/5"
            >
              Adquirir Pack — 50 MT
            </button>
            <button
              type="button"
              onClick={() =>
                handleLinkClick(hasCompletedQuiz ? onViewResults : onStartQuiz)
              }
              className="mt-2 flex min-h-[46px] items-center justify-center rounded-lg bg-gradient-to-r from-red-600 to-orange-500 px-4 text-sm font-bold text-white"
            >
              {hasCompletedQuiz ? 'Ver Meu Pack Personalizado' : 'COMEÇAR AGORA'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
