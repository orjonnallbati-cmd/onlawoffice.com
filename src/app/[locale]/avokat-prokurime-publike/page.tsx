import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { PROCUREMENT_PAGE } from "@/content/services/procurement";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale as Locale;
  const c = PROCUREMENT_PAGE[lang];
  return buildPageMetadata({
    locale: lang,
    routeKey: "procurement",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default async function ProcurementLawyerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  return <ServicePage lang={lang} routeKey="procurement" content={PROCUREMENT_PAGE[lang]} />;
}
