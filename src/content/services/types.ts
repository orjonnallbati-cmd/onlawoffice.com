/**
 * Forma e përmbajtjes për faqet e dedikuara të shërbimeve
 * (`src/components/services/ServicePage.tsx`).
 */
export type ServicePageContent = {
  metaTitle: string;
  metaDescription: string;
  title: string;
  subtitle: string;
  intro: string[];
  areasTitle: string;
  areas: { title: string; text: string }[];
  processTitle: string;
  process: { title: string; text: string }[];
  abroadTitle: string;
  abroad: string[];
  guidesTitle: string;
  /** Artikuj të blogut në të njëjtën gjuhë; bosh kur nuk ka. */
  guides: { label: string; slug: string }[];
  cta: { text: string; button: string };
  faqTitle: string;
  faq: { q: string; a: string }[];
  /** Teksti i lidhjes nga faqja e përgjithshme e shërbimeve. */
  linkLabel: string;
  serviceType: string;
};
