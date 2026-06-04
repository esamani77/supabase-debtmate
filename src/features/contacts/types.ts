export type Currency = "USD" | "EUR" | "GBP" | "IRT" | "TRY";
export type TransactionType = "LOAN" | "DEBT";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$", EUR: "€", GBP: "£", IRT: "T", TRY: "₺",
};

export interface ContactSummary {
  contact: {
    id: string;
    name: string;
    telegramId: string | null;
  };
  relationship: {
    id: string;
    currency: Currency;
  };
  netBalance: number; // positive = viewer owed, negative = viewer owes
}

export interface TransactionSummary {
  id: string;
  amount: number;
  type: TransactionType;
  addedByViewer: boolean;
  addedByName: string;
  note?: string;
  isSettled: boolean;
  createdAt: string;
  recurringTransactionId: string | null;
}

export interface ContactLogs {
  currency: Currency;
  transactions: TransactionSummary[];
}

export interface BankAccount {
  id: string;
  name: string;
  cardNumber: string;
  accountNumber: string;
  bankName: string;
  createdAt: string;
  updatedAt: string;
}

// positive to viewer = they lent me money / I borrowed
// positive to viewer = (addedByViewer && LOAN) || (!addedByViewer && DEBT)
export function getViewerEffect(tx: TransactionSummary): "lent" | "borrowed" {
  const positive =
    (tx.addedByViewer && tx.type === "LOAN") ||
    (!tx.addedByViewer && tx.type === "DEBT");
  return positive ? "lent" : "borrowed";
}
