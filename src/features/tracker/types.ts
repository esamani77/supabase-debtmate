export type Currency = "USD" | "EUR" | "GBP" | "IRT" | "TRY";

export const CURRENCY_SYMBOLS: Record<Currency, string> = {
  USD: "$",
  EUR: "€",
  GBP: "£",
  IRT: "T",
  TRY: "₺",
};

export const CURRENCIES: Currency[] = ["USD", "EUR", "GBP", "IRT", "TRY"];

export interface ExpenseCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  isSystem: boolean;
  userId: string | null;
}

export interface Expense {
  id: string;
  title: string;
  amount: number;
  currency: Currency;
  categoryId: string;
  category: ExpenseCategory;
  note: string | null;
  date: string;
  transactionId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ExpenseStats {
  totalByCategory: Array<{
    category: ExpenseCategory;
    amount: number;
  }>;
  monthlyTotals: Array<{
    year: number;
    month: number;
    total: number;
  }>;
  grandTotal: number;
}

export interface CreateExpenseInput {
  title: string;
  amount: number;
  currency: Currency;
  categoryId: string;
  note?: string;
  date?: string;
}

export const MONTH_NAMES = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
