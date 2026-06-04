import { apiWithAuth } from "@/lib/api";
import type {
  SplitSession,
  SplitSessionSummary,
  CalculateResult,
  CreateSplitInput,
  BillInput,
} from "./types";

const a = (token: string) => apiWithAuth(token);

export const listSplits = (token: string) =>
  a(token).get<SplitSessionSummary[]>("/api/splits").then((r) => r.data);

export const getSplit = (id: string, token: string) =>
  a(token).get<SplitSession>(`/api/splits/${id}`).then((r) => r.data);

export const createSplit = (body: CreateSplitInput, token: string) =>
  a(token).post<{ id: string }>("/api/splits", body).then((r) => r.data);

export const updateSplit = (
  id: string,
  body: { name?: string | null; currency?: string },
  token: string
) => a(token).patch(`/api/splits/${id}`, body).then((r) => r.data);

export const deleteSplit = (id: string, token: string) =>
  a(token).delete(`/api/splits/${id}`);

export const addBill = (id: string, bill: BillInput, token: string) =>
  a(token).post(`/api/splits/${id}/bills`, bill).then((r) => r.data);

export const replaceBills = (id: string, bills: BillInput[], token: string) =>
  a(token).put(`/api/splits/${id}/bills`, { bills }).then((r) => r.data);

export const calculateSplit = (id: string, token: string) =>
  a(token).post<CalculateResult>(`/api/splits/${id}/calculate`).then((r) => r.data);
