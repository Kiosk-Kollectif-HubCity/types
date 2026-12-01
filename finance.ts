export interface PlatformInfo {
  commissionRate: number;
  currency: 'XOF';
}

export interface ReservationFinance {
  version: 1;
  currency: 'XOF';
  ownerId: string;
  dailyPrice: number;
  days: number;
  grossAmount: number;
  commissionRate: number;
  commissionBasisPoints: number;
  commissionAmount: number;
  netAmount: number;
  frozenAt: string;
  source: 'booking' | 'seed';
}

export type WalletMovementKind =
  | 'rental_credit'
  | 'payout'
  | 'refund'
  | 'adjustment';

export interface WalletMovement {
  id: string;
  reservationId: string | null;
  kind: WalletMovementKind;
  amount: number;
  currency: string;
  reference: string;
  note: string;
  createdAt: string;
}

export interface WalletSummary {
  availableBalance: number;
  reservedWithdrawals: number;
  pendingEarnings: number;
  totalEarnings: number;
  totalPaidOut: number;
  totalRefunded: number;
  totalAdjustments: number;
  unverifiedReservations: number;
}

export type WithdrawalState =
  | 'pending'
  | 'processing'
  | 'paid'
  | 'rejected'
  | 'cancelled'
  | 'failed';

export interface WalletWithdrawal {
  id: string;
  userId: string;
  amount: number;
  currency: string;
  provider: 'fedapay';
  phoneNumber: string;
  status: WithdrawalState;
  externalReference: string | null;
  resolutionNote: string | null;
  createdAt: string;
  updatedAt: string;
  depositor?: { username: string; email: string };
  payoutId?: string | null;
  payoutStatus?: string | null;
  payoutError?: string | null;
}

export interface CreateWithdrawalInput {
  amount: number;
  phoneNumber: string;
  requestKey: string;
}

export interface UpdateWithdrawalInput {
  status: 'processing' | 'rejected';
  note?: string;
}
