import { apiWithAuth } from "@/lib/api";
import type { ContactSummary, ContactLogs, TransactionType } from "./types";

const a = (token: string) => apiWithAuth(token);

export const listContacts = (token: string) =>
  a(token).get<ContactSummary[]>("/api/contacts").then((r) => r.data);

export const getContactLogs = (contactId: string, token: string, limit = 50) =>
  a(token)
    .get<ContactLogs>(`/api/contacts/${contactId}/logs`, { params: { limit } })
    .then((r) => r.data);

export const createTransaction = (
  body: { contactId: string; amount: number; type: TransactionType; note?: string },
  token: string
) => a(token).post("/api/transactions", body).then((r) => r.data);

export const settleTransaction = (id: string, token: string) =>
  a(token).patch(`/api/transactions/${id}/settle`).then((r) => r.data);

export const deleteTransaction = (id: string, token: string) =>
  a(token).delete(`/api/transactions/${id}`);

export const settleAll = (contactId: string, token: string) =>
  a(token)
    .post<{ settledCount: number }>(`/api/contacts/${contactId}/settle-all`)
    .then((r) => r.data);

export const requestSettlement = (contactId: string, token: string) =>
  a(token)
    .post<{ ok: boolean }>(`/api/contacts/${contactId}/request-settlement`)
    .then((r) => r.data);
