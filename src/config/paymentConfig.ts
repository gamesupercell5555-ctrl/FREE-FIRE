export type MobilePaymentProvider = 'mpesa' | 'emola' | 'mkesh';

/**
 * Link oficial de pagamento móvel.
 * Quando recebermos o link de pagamento, basta preencher PAYMENT_LINK_URL
 * (ou definir VITE_PAYMENT_LINK_URL no ambiente).
 */
export const PAYMENT_LINK_URL: string =
  (import.meta.env.VITE_PAYMENT_LINK_URL as string | undefined)?.trim() || '';

export const PRODUCT_PRICE_MT = 50;

export function hasConfiguredPaymentLink(): boolean {
  return PAYMENT_LINK_URL.length > 0 && /^https?:\/\//i.test(PAYMENT_LINK_URL);
}

export function buildPaymentRedirectUrl(params: {
  provider: MobilePaymentProvider;
  phone: string;
  playerName: string;
  referenceCode: string;
}): string {
  if (!hasConfiguredPaymentLink()) return '';

  try {
    const url = new URL(PAYMENT_LINK_URL);
    url.searchParams.set('amount', String(PRODUCT_PRICE_MT));
    url.searchParams.set('currency', 'MZN');
    url.searchParams.set('method', params.provider);
    url.searchParams.set('phone', params.phone);
    url.searchParams.set('customer', params.playerName);
    url.searchParams.set('ref', params.referenceCode);
    return url.toString();
  } catch {
    return PAYMENT_LINK_URL;
  }
}

/**
 * Verifica se o gateway redirecionou de volta com confirmação real de pagamento.
 * Só desbloqueia mediante retorno válido da URL de pagamento quando um link real está configurado.
 */
export function checkPaymentReturnFromUrl(): { confirmed: boolean; reference?: string } {
  if (typeof window === 'undefined') return { confirmed: false };
  if (!hasConfiguredPaymentLink()) return { confirmed: false };

  const params = new URLSearchParams(window.location.search);
  const status = (
    params.get('payment_status') ||
    params.get('status') ||
    params.get('tx_status') ||
    ''
  ).toLowerCase();

  const isConfirmed =
    status === 'paid' ||
    status === 'confirmed' ||
    status === 'completed' ||
    status === 'success' ||
    status === 'approved';

  const reference = params.get('ref') || params.get('transaction_id') || undefined;

  return { confirmed: isConfirmed, reference };
}
