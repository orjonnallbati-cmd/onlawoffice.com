import type { Metadata } from "next";
import Link from "next/link";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import GoldDivider from "@/components/ui/GoldDivider";
import CTABanner from "@/components/home/CTABanner";
import { getDictionary } from "@/lib/dictionaries";
import { getLocalizedPath } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import { SITE, ORG_ID, PERSON_ID } from "@/lib/entity";
import { OFFICE } from "@/lib/constants";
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
  const dict = await getDictionary(lang);
  const c = PROPERTY_PAGE[lang];

  const pagePath = getLocalizedPath(lang, "property");
  const blogPath = getLocalizedPath(lang, "blog");
  const contactPath = getLocalizedPath(lang, "contact");
  const pageUrl = `${SITE}${pagePath}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: c.title,
      description: c.metaDescription,
      serviceType: c.serviceType,
      url: pageUrl,
      inLanguage: lang,
      areaServed: { "@type": "Country", name: "Albania" },
      provider: { "@type": "LegalService", "@id": ORG_ID, name: OFFICE.name, url: SITE },
      employee: { "@id": PERSON_ID },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "OnLaw Office", item: `${SITE}${getLocalizedPath(lang, "home")}` },
        { "@type": "ListItem", position: 2, name: dict.nav.services, item: `${SITE}${getLocalizedPath(lang, "services")}` },
        { "@type": "ListItem", position: 3, name: c.title, item: pageUrl },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faq.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ];

  return (
    <>
      {jsonLd.map((data, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
        />
      ))}

      <PageHeader title={c.title} subtitle={c.subtitle} />

      {/* Hyrja */}
      <section className="py-16 lg:py-20 bg-light">
        <Container>
          <div className="max-w-3xl mx-auto space-y-6">
            {c.intro.map((p) => (
              <p key={p} className="text-lg text-gray-600 leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      {/* Çështjet */}
      <section className="py-16 lg:py-20 bg-alt">
        <Container>
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl lg:text-4xl text-navy">{c.areasTitle}</h2>
            <GoldDivider short className="!mx-0 mt-6 mb-10" />
            <div className="grid gap-px bg-gray-300 border border-gray-300 md:grid-cols-2">
              {c.areas.map((area) => (
                <div key={area.title} className="bg-white p-8">
                  <h3 className="text-xl text-navy mb-3">{area.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{area.text}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 bg-white border border-gray-300 p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <p className="text-gray-600 leading-relaxed md:max-w-2xl">{c.cta.text}</p>
              <Link
                href={contactPath}
                className="inline-flex justify-center shrink-0 px-8 py-4 bg-navy text-white text-xs font-semibold uppercase tracking-[0.16em] hover:opacity-90 transition-opacity"
              >
                {c.cta.button}
              </Link>
            </div>
          </div>
        </Container>
      </section>

      {/* Procesi */}
      <section className="py-16 lg:py-20 bg-light">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl text-navy">{c.processTitle}</h2>
            <GoldDivider short className="!mx-0 mt-6 mb-10" />
            <ol className="space-y-8">
              {c.process.map((step, i) => (
                <li key={step.title} className="flex gap-6">
                  <span
                    className="font-display text-3xl text-gold leading-none w-8 shrink-0"
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xl text-navy mb-2">{step.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      {/* Klientë jashtë vendit + udhëzues */}
      <section className="py-16 lg:py-20 bg-alt">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl text-navy">{c.abroadTitle}</h2>
            <GoldDivider short className="!mx-0 mt-6 mb-8" />
            <div className="space-y-5">
              {c.abroad.map((p) => (
                <p key={p} className="text-gray-600 leading-relaxed">
                  {p}
                </p>
              ))}
            </div>

            <h2 className="text-2xl text-navy mt-14 mb-5">{c.guidesTitle}</h2>
            <ul className="border-t border-gray-300">
              {c.guides.map((g) => (
                <li key={g.slug} className="border-b border-gray-300">
                  <Link
                    href={`${blogPath}/${g.slug}`}
                    className="flex items-center justify-between gap-4 py-4 text-navy hover:text-gold transition-colors"
                  >
                    <span>{g.label}</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* Pyetje të shpeshta */}
      <section className="py-16 lg:py-24 bg-navy text-white">
        <Container>
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl lg:text-4xl mb-4">{c.faqTitle}</h2>
            <GoldDivider short className="!mx-0 mb-10" />
            <dl className="divide-y divide-white/15 border-t border-b border-white/15">
              {c.faq.map((item) => (
                <div key={item.q} className="py-6">
                  <dt className="text-xl font-display mb-3">{item.q}</dt>
                  <dd className="text-gray-300 leading-relaxed">{item.a}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <CTABanner dict={dict} locale={lang} />
    </>
  );
}
