import { apiWithAuth } from "@/lib/api";
import type { Expense, ExpenseCategory, ExpenseStats, CreateExpenseInput } from "./types";

const a = (token: string) => apiWithAuth(token);

export const listExpenses = (
  token: string,
  filters: { month?: number; year?: number; categoryId?: string } = {}
) =>
  a(token)
    .get<Expense[]>("/api/expenses", { params: filters })
    .then((r) => r.data);

export const getExpenseStats = (token: string, month: number, year: number) =>
  a(token)
    .get<ExpenseStats>("/api/expenses/stats", { params: { month, year } })
    .then((r) => r.data);

export const createExpense = (body: CreateExpenseInput, token: string) =>
  a(token).post<Expense>("/api/expenses", body).then((r) => r.data);

export const updateExpense = (id: string, body: Partial<CreateExpenseInput>, token: string) =>
  a(token).patch<Expense>(`/api/expenses/${id}`, body).then((r) => r.data);

export const deleteExpense = (id: string, token: string) =>
  a(token).delete(`/api/expenses/${id}`);

export const listCategories = (token: string) =>
  a(token).get<ExpenseCategory[]>("/api/expense-categories").then((r) => r.data);

export const createCategory = (
  body: { name: string; icon: string; color: string },
  token: string
) => a(token).post<ExpenseCategory>("/api/expense-categories", body).then((r) => r.data);

export const deleteCategory = (id: string, token: string) =>
  a(token).delete(`/api/expense-categories/${id}`);
