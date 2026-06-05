import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import Shell from "@/features/dashboard/components/Shell";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect(`/${locale}/auth/login`);
  }

  return <Shell locale={locale}>{children}</Shell>;
}
