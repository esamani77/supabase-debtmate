"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useSession } from "next-auth/react";
import {
  listContacts,
  getContactLogs,
  createTransaction,
  settleTransaction,
  deleteTransaction,
  settleAll,
} from "./api";
import type { TransactionType } from "./types";

function useToken() {
  const { data: session } = useSession();
  return (session?.accessToken as string) ?? "";
}

export function useContacts() {
  const token = useToken();
  return useQuery({
    queryKey: ["contacts"],
    queryFn: () => listContacts(token),
    enabled: !!token,
  });
}

export function useContactLogs(contactId: string, limit = 50) {
  const token = useToken();
  return useQuery({
    queryKey: ["contact-logs", contactId, limit],
    queryFn: () => getContactLogs(contactId, token, limit),
    enabled: !!token && !!contactId,
    staleTime: 0,
  });
}

export function useCreateTransaction() {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (body: { contactId: string; amount: number; type: TransactionType; note?: string }) =>
      createTransaction(body, token),
    onSuccess: (_data, vars) => {
      qc.invalidateQueries({ queryKey: ["contacts"] });
      qc.invalidateQueries({ queryKey: ["contact-logs", vars.contactId] });
    },
  });
}

export function useSettleTransaction(contactId: string) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (id: string) => settleTransaction(id, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contacts"] });
      qc.invalidateQueries({ queryKey: ["contact-logs", contactId] });
    },
  });
}

export function useDeleteTransaction(contactId: string) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: (id: string) => deleteTransaction(id, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contacts"] });
      qc.invalidateQueries({ queryKey: ["contact-logs", contactId] });
    },
  });
}

export function useSettleAll(contactId: string) {
  const qc = useQueryClient();
  const token = useToken();
  return useMutation({
    mutationFn: () => settleAll(contactId, token),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["contacts"] });
      qc.invalidateQueries({ queryKey: ["contact-logs", contactId] });
    },
  });
}
