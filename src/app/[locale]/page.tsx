import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import LandingPage from "@/features/landing/components/LandingPage";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "hero" });

  return {
    title: "DebtMate — Track it. Settle it. Stay friends.",
    description:
      "The operator console behind DebtMate. Watch every user, relationship, transaction and split session flow across IRR, USD and EUR.",
    openGraph: {
      title: "DebtMate — Track it. Settle it. Stay friends.",
      description:
        "The operator console behind DebtMate. Watch every user, relationship, transaction and split session flow across IRR, USD and EUR.",
      type: "website",
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return <LandingPage locale={locale} />;
}
