"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useUser } from "@/providers/SupabaseProvider";
import {
  listExpenses,
  getExpenseStats,
  createExpense,
  updateExpense,
  deleteExpense,
  listCategories,
  createCategory,
  deleteCategory,
} from "./api";
import type { CreateExpenseInput } from "./types";

export function useExpenses(month: number, year: number, categoryId?: string) {
  const user = useUser();
  return useQuery({
    queryKey: ["expenses", month, year, categoryId],
    queryFn: () => listExpenses({ month, year, ...(categoryId ? { categoryId } : {}) }),
    enabled: !!user,
    staleTime: 30_000,
  });
}

export function useExpenseStats(month: number, year: number) {
  const user = useUser();
  return useQuery({
    queryKey: ["expense-stats", month, year],
    queryFn: () => getExpenseStats(month, year),
    enabled: !!user,
    staleTime: 30_000,
  });
}

export function useCategories() {
  const user = useUser();
  return useQuery({
    queryKey: ["expense-categories"],
    queryFn: () => listCategories(),
    enabled: !!user,
    staleTime: 5 * 60_000,
  });
}

export function useCreateExpense(month: number, year: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: CreateExpenseInput) => createExpense(body),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useUpdateExpense(month: number, year: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateExpenseInput> }) =>
      updateExpense(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useDeleteExpense(month: number, year: number) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteExpense(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: { name: string; icon: string; color: string }) =>
      createCategory(body),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expense-categories"] }),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteCategory(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expense-categories"] }),
  });
}
