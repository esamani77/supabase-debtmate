import { auth } from "@auth";
import { redirect } from "next/navigation";
import Shell from "@/features/dashboard/components/Shell";

export default async function DashboardLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const session = await auth();

  if (!session) {
    redirect(`/${locale}/auth/login`);
  }

  return <Shell locale={locale}>{children}</Shell>;
}
