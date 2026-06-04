"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import {
  listSplits,
  getSplit,
  createSplit,
  deleteSplit,
  addBill,
  calculateSplit,
} from "./api";
import type { CreateSplitInput, BillInput } from "./types";

function useToken() {
  const { data: session } = useSession();
  return (session?.accessToken as string) ?? "";
}

export function useSplits() {
  const token = useToken();
  return useQuery({
    queryKey: ["splits"],
    queryFn: () => listSplits(token),
    enabled: !!token,
  });
}

export function useSplitSession(id: string) {
  const token = useToken();
  return useQuery({
    queryKey: ["split", id],
    queryFn: () => getSplit(id, token),
    enabled: !!token && !!id,
    staleTime: 0,
  });
}

export function useCreateSplit() {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (body: CreateSplitInput) => createSplit(body, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["splits"] }),
  });
}

export function useDeleteSplit() {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (id: string) => deleteSplit(id, token),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["splits"] }),
  });
}

export function useAddBill(sessionId: string) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (bill: BillInput) => addBill(sessionId, bill, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["split", sessionId] });
      qc.invalidateQueries({ queryKey: ["splits"] });
    },
  });
}

export function useCalculateSplit(sessionId: string) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: () => calculateSplit(sessionId, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["split", sessionId] });
      qc.invalidateQueries({ queryKey: ["splits"] });
    },
  });
}
