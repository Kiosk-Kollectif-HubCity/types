export type CheckoutMethod = 'moov_tg' | 'togocel' | 'card';
export interface CheckoutOptions {
  provider: 'fedapay';
  environment: 'sandbox' | 'live';
  cardEnabled: boolean;
  sandboxPhone: string | null;
}
export type CheckoutStatus =
  | 'initializing'
  | 'waiting_payment'
  | 'paid'
  | 'cancelled'
  | 'failed'
  | 'expired'
  | 'review';

export interface CheckoutItem {
  id: string;
  name: string;
  thumbnail: string;
  startDate: string;
  endDate: string;
  days: number;
  amount: number;
}

export interface CheckoutSession {
  ref: string;
  provider: 'fedapay';
  amount: number;
  currency: 'XOF';
  status: CheckoutStatus;
  expiresAt: string | null;
  transactionId: number | null;
  environment: 'sandbox' | 'live';
  publicKey: string | null;
  mobilePaymentRequested: boolean;
  items: CheckoutItem[];
}

export interface ReservationCheckoutResponse {
  provider: string;
  url: string;
  ref: string;
}
