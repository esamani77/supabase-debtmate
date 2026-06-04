import type { Currency } from "@/features/splits/types";
export type { Currency };
export { CURRENCY_SYMBOLS, CURRENCIES } from "@/features/splits/types";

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
