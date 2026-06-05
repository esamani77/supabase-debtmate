import { createClient } from "@/lib/supabase/client";

export async function signInWithPassword(
  method: "email" | "phone",
  target: string,
  password: string
) {
  const supabase = createClient();
  const credentials =
    method === "email"
      ? { email: target, password }
      : { phone: target, password };
  const { data, error } = await supabase.auth.signInWithPassword(credentials);
  if (error) throw error;
  return data;
}

export async function sendOtp(target: string, type: "email" | "phone") {
  const supabase = createClient();
  if (type === "email") {
    // signUp sends a confirmation OTP email (requires "OTP instead of magic link" in Supabase Dashboard)
    const { error } = await supabase.auth.signUp({
      email: target,
      password: "__placeholder__",
    });
    if (error) throw error;
  } else {
    const { error } = await supabase.auth.signInWithOtp({ phone: target });
    if (error) throw error;
  }
}

export async function verifyOtpAndRegister(payload: {
  method: "email" | "phone";
  target: string;
  password: string;
  otp: string;
}) {
  const supabase = createClient();
  if (payload.method === "email") {
    const { error } = await supabase.auth.verifyOtp({
      email: payload.target,
      token: payload.otp,
      type: "signup",
    });
    if (error) throw error;
  } else {
    const { error } = await supabase.auth.verifyOtp({
      phone: payload.target,
      token: payload.otp,
      type: "sms",
    });
    if (error) throw error;
  }
  // After OTP verify the user is logged in; set the real password
  const { error: updateErr } = await supabase.auth.updateUser({
    password: payload.password,
  });
  if (updateErr) throw updateErr;
}

export async function signOut() {
  const supabase = createClient();
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}
