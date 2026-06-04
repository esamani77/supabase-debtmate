export const BOT_USERNAME =
  process.env.NEXT_PUBLIC_BOT_USERNAME ?? "@debt_mate_bo";

export const BOT_URL = `https://t.me/${BOT_USERNAME.replace("@", "")}`;
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3001";
