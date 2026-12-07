import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { DPO_PAGE } from "@/content/services/dpo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale as Locale;
  const c = DPO_PAGE[lang];
  return buildPageMetadata({
    locale: lang,
    routeKey: "dpo",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default async function ExternalDpoPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  return <ServicePage lang={lang} routeKey="dpo" content={DPO_PAGE[lang]} />;
}
