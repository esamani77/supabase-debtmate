import api, { apiWithAuth } from "@/lib/api";

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
  user: { id: string; name: string; email?: string; phone?: string };
}

export async function sendOtp(target: string, type: "email" | "phone") {
  const res = await api.post("/api/auth/otp/send", { target, type });
  return res.data;
}

export async function register(payload: {
  method: "email" | "phone";
  target: string;
  password: string;
  otp: string;
}): Promise<AuthResponse> {
  const res = await api.post("/api/auth/register", payload);
  return res.data;
}

export async function logout(refreshToken: string) {
  return api.post("/api/auth/logout", { refreshToken });
}

export async function connectTelegram(accessToken: string) {
  const res = await apiWithAuth(accessToken).post("/api/auth/connect/telegram/init");
  return res.data;
}

export async function telegramStatus(accessToken: string) {
  const res = await apiWithAuth(accessToken).get("/api/auth/connect/telegram/status");
  return res.data;
}
