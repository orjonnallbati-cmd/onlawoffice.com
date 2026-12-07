import type { Metadata } from "next";
import ServicePage from "@/components/services/ServicePage";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { PROPERTY_PAGE } from "@/content/services/property";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale as Locale;
  const c = PROPERTY_PAGE[lang];
  return buildPageMetadata({
    locale: lang,
    routeKey: "property",
    title: c.metaTitle,
    description: c.metaDescription,
  });
}

export default async function PropertyLawyerPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  return <ServicePage lang={lang} routeKey="property" content={PROPERTY_PAGE[lang]} />;
}
