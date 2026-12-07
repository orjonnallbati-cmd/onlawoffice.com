import type { Metadata } from "next";
import Image from "next/image";
import PageHeader from "@/components/ui/PageHeader";
import Container from "@/components/ui/Container";
import ContactForm from "@/components/contact/ContactForm";
import { OFFICE } from "@/lib/constants";
import { getDictionary } from "@/lib/dictionaries";
import type { Locale } from "@/lib/i18n";
import { getLocalizedPath } from "@/lib/i18n";
import { buildPageMetadata } from "@/lib/seo";
import {
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
} from "@heroicons/react/24/outline";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = locale as Locale;
  const dict = await getDictionary(lang);
  return buildPageMetadata({
    locale: lang,
    routeKey: "contact",
    title: dict.metadata.contact.title,
    description: dict.metadata.contact.description,
  });
}

export default async function KontaktPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const lang = locale as Locale;
  const dict = await getDictionary(lang);
  const cp = dict.contactPage;

  return (
    <>
      <PageHeader title={cp.title} subtitle={cp.subtitle} />

      <section className="py-16 lg:py-24 bg-light">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="text-2xl text-navy mb-2">
                {cp.formTitle}
              </h2>
              <p className="text-gray-500 text-sm mb-6">
                {cp.formSubtitle}
              </p>
              <ContactForm dict={dict.contactForm} locale={lang} privacyPath={getLocalizedPath(lang, "privacy")} />
            </div>

            {/* Contact Info */}
            <div className="lg:col-span-2">
              {/* Av. Nallbati në zyrë — pamja nga dritarja është ajo reale e studios */}
              <div className="relative w-full max-w-[360px] aspect-[4/5] mx-auto lg:mx-0 mb-8 bg-navy-50">
                <Image
                  src="/images/orjon-nallbati-studio.jpg"
                  alt={`${OFFICE.lawyer} — ${OFFICE.name}, ${OFFICE.address}`}
                  fill
                  sizes="360px"
                  className="object-cover"
                />
              </div>
              <div className="bg-white border border-gray-200 p-8">
                <h2 className="text-2xl text-navy mb-6">
                  {cp.infoTitle}
                </h2>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gray-300 flex items-center justify-center shrink-0">
                      <MapPinIcon className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="font-medium text-dark text-sm">{cp.address}</p>
                      <p className="text-gray-500 text-sm">{OFFICE.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gray-300 flex items-center justify-center shrink-0">
                      <PhoneIcon className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="font-medium text-dark text-sm">{cp.phone}</p>
                      <a
                        href={`tel:${OFFICE.phone}`}
                        className="text-gray-500 hover:text-navy text-sm"
                      >
                        {OFFICE.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gray-300 flex items-center justify-center shrink-0">
                      <EnvelopeIcon className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="font-medium text-dark text-sm">{cp.email}</p>
                      <a
                        href={`mailto:${OFFICE.email}`}
                        className="text-gray-500 hover:text-navy text-sm"
                      >
                        {OFFICE.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 border border-gray-300 flex items-center justify-center shrink-0">
                      <ClockIcon className="w-5 h-5 text-navy" />
                    </div>
                    <div>
                      <p className="font-medium text-dark text-sm">
                        {cp.workingHours}
                      </p>
                      <p className="text-gray-500 text-sm">
                        {cp.workingHoursValue}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Office info */}
                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-xs text-gray-400">
                    NUIS: {OFFICE.nuis} | Lic. {OFFICE.license}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">
                    {OFFICE.chamber}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Map */}
      <section className="h-80 lg:h-96 bg-gray-200">
        <iframe
          title="OnLaw Office Location"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2996.312339154977!2d19.8147042!3d41.3238473!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x135031aadf8f08fd%3A0xa74e7f07b8afe11b!2sOnLaw%20Office%20%E2%80%93%20Av.%20Orjon%20Nallbati!5e0!3m2!1ssq!2sal!4v1"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>
    </>
  );
}
