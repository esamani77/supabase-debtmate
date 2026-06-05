"use client";

import { useMutation } from "@tanstack/react-query";
import { signInWithPassword, sendOtp, verifyOtpAndRegister } from "./api";
import type { AuthMode } from "./types";

export function useSignIn() {
  return useMutation({
    mutationFn: ({
      mode,
      identifier,
      password,
    }: {
      mode: AuthMode;
      identifier: string;
      password: string;
    }) => signInWithPassword(mode, identifier, password),
  });
}

export function useSendOtp() {
  return useMutation({
    mutationFn: ({ target, mode }: { target: string; mode: AuthMode }) =>
      sendOtp(target, mode),
  });
}

export function useVerifyAndRegister() {
  return useMutation({
    mutationFn: verifyOtpAndRegister,
  });
}
