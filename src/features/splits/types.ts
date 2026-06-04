export type Currency = "USD" | "EUR" | "GBP" | "IRT" | "TRY";
export type SplitStatus = "DRAFT" | "CALCULATED" | "SHARED";
export type SplitType = "EQUAL" | "PERCENTAGE" | "CUSTOM";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  IRT: "T",
  TRY: "₺",
};

export const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "IRT", "TRY"];

export interface SplitSessionSummary {
  id: string;
  name: string | null;
  currency: Currency;
  status: SplitStatus;
  participants: string[];
  billCount: number;
  shareToken: string | null;
  createdAt: string;
}

export interface SplitBill {
  id: string;
  name: string;
  totalAmount: number;
  paidByIndex: number;
  paidBy: string;
  splitType: SplitType;
  shares: number[];
}

export interface BankAccount {
  bankName: string;
  cardNumber?: string;
  accountNumber?: string;
  name?: string;
}

export interface SplitTransfer {
  from: string;
  to: string;
  amount: number;
  symbol?: string;
  bankAccounts?: BankAccount[];
}

export interface SplitSession {
  id: string;
  name: string | null;
  currency: Currency;
  status: SplitStatus;
  participants: string[];
  participantTelegramIds: string[];
  bills: SplitBill[];
  netBalances: number[] | null;
  transfers: SplitTransfer[] | null;
  shareToken: string | null;
  shareLink: string | null;
  expiresAt: string | null;
  createdAt: string;
}

export interface CalculateResult {
  netBalances: Array<{ participant: string; balance: number }>;
  transfers: SplitTransfer[];
  shareToken: string;
  shareLink: string;
}

export interface CreateSplitInput {
  name?: string;
  currency: Currency;
  participants: string[];
  participantTelegramIds?: string[];
}

export interface BillInput {
  name: string;
  totalAmount: number;
  paidByIndex: number;
  splitType: SplitType;
  shares: number[];
}
