import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Lock,
  Smartphone,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
  buildPaymentRedirectUrl,
  hasConfiguredPaymentLink,
  MobilePaymentProvider,
  PRODUCT_PRICE_MT,
} from '../config/paymentConfig';

interface CheckoutSectionProps {
  hasCompletedQuiz: boolean;
  isPaid?: boolean;
  onStartQuiz?: () => void;
  profileLabel?: string;
}

export function CheckoutSection({
  hasCompletedQuiz,
  isPaid = false,
  onStartQuiz,
  profileLabel,
}: CheckoutSectionProps) {
  const [selectedProvider, setSelectedProvider] = useState<MobilePaymentProvider>('mpesa');
  const [playerName, setPlayerName] = useState('');
  const [mobilePhone, setMobilePhone] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [pendingOrder, setPendingOrder] = useState<{
    name: string;
    phone: string;
    providerLabel: string;
    referenceCode: string;
    paymentUrl: string;
  } | null>(null);

  const providerLabels: Record<MobilePaymentProvider, string> = {
    mpesa: 'M-Pesa (84 / 85)',
    emola: 'e-Mola (86 / 87)',
    mkesh: 'mKesh / Carteira Móvel',
  };

  const linkConfigured = hasConfiguredPaymentLink();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanName = playerName.trim();
    const cleanPhone = mobilePhone.replace(/\s+/g, '');

    if (cleanName.length < 2) {
      setFormError('Indica o teu nome ou nick de jogador para associar ao pedido.');
      return;
    }

    if (!/^[+\d]{8,15}$/.test(cleanPhone)) {
      setFormError('Insere um número de telemóvel válido para pagamento móvel (ex: 84 000 0000).');
      return;
    }

    setFormError(null);
    const refSeed = `${cleanName.slice(0, 3).toUpperCase()}-${cleanPhone.slice(-4)}`;
    const referenceCode = `BAS-${refSeed}`;
    const paymentUrl = buildPaymentRedirectUrl({
      provider: selectedProvider,
      phone: cleanPhone,
      playerName: cleanName,
      referenceCode,
    });

    setPendingOrder({
      name: cleanName,
      phone: cleanPhone,
      providerLabel: providerLabels[selectedProvider],
      referenceCode,
      paymentUrl,
    });

    if (paymentUrl) {
      window.location.assign(paymentUrl);
    }
  };

  if (isPaid) {
    return null;
  }

  return (
    <section id="adquirir-pack" className="no-print border-t border-white/10 bg-[#09090D] py-12 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="rounded-2xl border border-orange-500/30 bg-gradient-to-br from-[#13131B] via-[#101016] to-[#170E10] p-5 sm:p-10">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left: Product Value & Official Price */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-semibold tracking-wider text-orange-400">
                  Pagamento Móvel · BRUTO AJUSTES SENSE
                </p>
                <h2 className="font-display mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
                  DESBLOQUEIA O TEU PACK NO TELEMÓVEL
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Após confirmares o pagamento móvel de 50 MT, recebes acesso imediato à tua sensibilidade calibrada, configuração de HUD, e-book completo de 3 páginas e à aba exclusiva de download em PDF.
                </p>

                {profileLabel && (
                  <p className="mt-3 text-xs font-semibold text-orange-300">
                    Configuração pronta para desbloqueio: {profileLabel}
                  </p>
                )}

                <ul className="mt-6 space-y-2.5 text-sm text-zinc-200">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                    <span>Sensibilidade completa calibrada (Geral, Ponto Vermelho, 2X, 4X, AWM e Olhadinha)</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                    <span>HUD e quantidade de dedos recomendada com tamanhos e transparência</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-orange-400" />
                    <span>E-book completo de 3 páginas + Aba Download em PDF desbloqueada após pagamento</span>
                  </li>
                </ul>
              </div>

              {/* Highlighted Official Price */}
              <div className="mt-8 rounded-xl border border-white/10 bg-[#0A0A0E] p-5">
                <p className="text-xs font-semibold text-zinc-400">PREÇO OFICIAL DO PACK</p>
                <div className="mt-1 flex flex-wrap items-baseline gap-3">
                  <span className="font-display text-4xl font-extrabold tabular-nums text-white sm:text-5xl">
                    {PRODUCT_PRICE_MT} MT
                  </span>
                  <span className="font-display text-xl font-bold text-orange-400">
                    50 METICAIS
                  </span>
                </div>
                <p className="mt-1.5 text-xs text-zinc-400">
                  Pagamento único via telemóvel · Acesso libertado apenas após confirmação real do pagamento
                </p>
              </div>
            </div>

            {/* Right: Mobile Payment Checkout */}
            <div className="lg:col-span-6">
              <div className="rounded-xl border border-white/10 bg-[#0B0B10] p-5 sm:p-6">
                <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-white">
                      PAGAMENTO MÓVEL — {PRODUCT_PRICE_MT} MT
                    </h3>
                    <p className="text-xs text-zinc-400">
                      Selecciona a tua carteira móvel e conclui pelo link de pagamento
                    </p>
                  </div>
                  <Lock className="h-5 w-5 shrink-0 text-orange-400" />
                </div>

                {!hasCompletedQuiz && onStartQuiz && (
                  <div className="mt-4 flex flex-col gap-3 rounded-lg border border-orange-500/30 bg-orange-500/10 p-3.5 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs leading-relaxed text-zinc-200">
                      Responde primeiro às 10 perguntas para gerar a tua sensibilidade e HUD personalizados antes de pagar.
                    </p>
                    <button
                      type="button"
                      onClick={onStartQuiz}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-orange-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-400"
                    >
                      <span>Fazer Quiz</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  {/* Mobile Money Provider Selector */}
                  <div>
                    <span className="block text-xs font-semibold text-zinc-300">
                      Carteira Móvel (Telemóvel)
                    </span>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProvider('mpesa')}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-bold transition-colors ${
                          selectedProvider === 'mpesa'
                            ? 'border-red-500 bg-red-600/20 text-white'
                            : 'border-white/10 bg-[#13131A] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <Smartphone className="h-4 w-4 text-red-400" />
                        <span>M-Pesa</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProvider('emola')}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-bold transition-colors ${
                          selectedProvider === 'emola'
                            ? 'border-orange-500 bg-orange-500/20 text-white'
                            : 'border-white/10 bg-[#13131A] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <Smartphone className="h-4 w-4 text-orange-400" />
                        <span>e-Mola</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setSelectedProvider('mkesh')}
                        className={`flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-lg border px-3 text-xs font-bold transition-colors ${
                          selectedProvider === 'mkesh'
                            ? 'border-orange-500 bg-orange-500/20 text-white'
                            : 'border-white/10 bg-[#13131A] text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <Smartphone className="h-4 w-4 text-zinc-300" />
                        <span>mKesh</span>
                      </button>
                    </div>
                  </div>

                  {/* Player Info Inputs */}
                  <div>
                    <label htmlFor="player-name" className="block text-xs font-semibold text-zinc-300">
                      Nome ou Nick no Free Fire
                    </label>
                    <input
                      id="player-name"
                      type="text"
                      autoComplete="name"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                      placeholder="Ex: BrutoFF"
                      className="mt-1.5 min-h-[48px] w-full rounded-lg border border-white/15 bg-[#13131B] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label htmlFor="player-mobile" className="block text-xs font-semibold text-zinc-300">
                      Número de Telemóvel para Pagamento Móvel
                    </label>
                    <input
                      id="player-mobile"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={mobilePhone}
                      onChange={(e) => setMobilePhone(e.target.value)}
                      placeholder="Ex: 84 000 0000"
                      className="mt-1.5 min-h-[48px] w-full rounded-lg border border-white/15 bg-[#13131B] px-3.5 text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-red-400">
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="flex min-h-[54px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-gradient-to-r from-red-600 to-orange-500 px-6 py-3.5 text-sm font-extrabold tracking-wide text-white shadow-lg shadow-red-600/25 transition-all duration-150 hover:brightness-110 active:scale-[0.98] sm:text-base"
                  >
                    <span>ADQUIRIR O MEU PACK — {PRODUCT_PRICE_MT} MT</span>
                    {linkConfigured && <ExternalLink className="h-4 w-4" />}
                  </button>
                </form>

                {/* Payment Link Status Panel (Never fakes completion) */}
                {pendingOrder && (
                  <div
                    role="status"
                    className="mt-5 rounded-xl border border-orange-500/40 bg-[#151214] p-4 text-left"
                  >
                    <div className="flex items-start gap-2.5">
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange-400" />
                      <div>
                        {pendingOrder.paymentUrl ? (
                          <>
                            <p className="text-sm font-bold text-white">
                              A encaminhar para o pagamento móvel ({PRODUCT_PRICE_MT} MT)
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                              Se o redirecionamento automático não abrir no teu telemóvel, toca no link abaixo. O e-book, a sensibilidade e a aba de download são desbloqueados após confirmação real do pagamento.
                            </p>
                            <a
                              href={pendingOrder.paymentUrl}
                              className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-400"
                            >
                              <span>Abrir Link de Pagamento Móvel</span>
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </>
                        ) : (
                          <>
                            <p className="text-sm font-bold text-white">
                              Checkout móvel pronto — a aguardar link oficial de pagamento
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                              Os teus dados móveis foram validados para {pendingOrder.providerLabel}. Assim que o link oficial de pagamento for adicionado, este botão processará os {PRODUCT_PRICE_MT} MT e libertará o e-book, a sensibilidade e a aba de download após confirmação real.
                            </p>
                          </>
                        )}

                        <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-2.5 font-mono text-xs text-zinc-300">
                          <span>Jogador: {pendingOrder.name}</span>
                          <span className="tabular-nums">Valor: {PRODUCT_PRICE_MT} MT</span>
                          <span>Telemóvel: {pendingOrder.phone}</span>
                          <span className="tabular-nums">Ref: {pendingOrder.referenceCode}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
