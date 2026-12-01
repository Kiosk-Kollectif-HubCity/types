import { Tool } from './tools';
import { User } from './users';
import { PaginatedResult } from './pagination.types';
import type { ReservationFinance } from './finance';

export enum ReservationRequestStatus {
  PENDING = 'pending',
  ACCEPTED = 'accepted',
  PICKED_UP = 'picked_up',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled',
  WAITING_PAYMENT = 'waiting_payment',
}

export enum ReservationGroupByField {
  REF = 'ref',
  RENTER = 'renter',
  STATUS = 'status',
}

export interface Reservation {
  id: string;
  ref: string;
  tool: Tool;
  renter: User;
  start_date: string;
  end_date: string;
  status: ReservationRequestStatus;
  createdAt: string;
  finance?: ReservationFinance | null;
}

export interface ReservationGroup {
  /** Valeur du champ groupé (ref, renterId, status) */
  key: string;
  count: number;
  reservations: Reservation[];
}

export interface ReservationFlatResult {
  grouped: false;
  data: PaginatedResult<Reservation>;
}

export interface ReservationGroupedResult {
  grouped: true;
  groupBy: ReservationGroupByField;
  data: PaginatedResult<ReservationGroup>;
}

export type ReservationFindAllResult =
  | ReservationFlatResult
  | ReservationGroupedResult;
