"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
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

function useToken() {
  const { data: session } = useSession();
  return (session?.accessToken as string) ?? "";
}

export function useExpenses(month: number, year: number, categoryId?: string) {
  const token = useToken();
  return useQuery({
    queryKey: ["expenses", month, year, categoryId],
    queryFn: () => listExpenses(token, { month, year, ...(categoryId ? { categoryId } : {}) }),
    enabled: !!token,
    staleTime: 30_000,
  });
}

export function useExpenseStats(month: number, year: number) {
  const token = useToken();
  return useQuery({
    queryKey: ["expense-stats", month, year],
    queryFn: () => getExpenseStats(token, month, year),
    enabled: !!token,
    staleTime: 30_000,
  });
}

export function useCategories() {
  const token = useToken();
  return useQuery({
    queryKey: ["expense-categories"],
    queryFn: () => listCategories(token),
    enabled: !!token,
    staleTime: 5 * 60_000,
  });
}

export function useCreateExpense(month: number, year: number) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (body: CreateExpenseInput) => createExpense(body, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useUpdateExpense(month: number, year: number) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<CreateExpenseInput> }) =>
      updateExpense(id, data, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useDeleteExpense(month: number, year: number) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (id: string) => deleteExpense(id, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["expenses", month, year] });
      qc.invalidateQueries({ queryKey: ["expense-stats", month, year] });
    },
  });
}

export function useCreateCategory() {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (body: { name: string; icon: string; color: string }) =>
      createCategory(body, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expense-categories"] }),
  });
}

export function useDeleteCategory() {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (id: string) => deleteCategory(id, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["expense-categories"] }),
  });
}
