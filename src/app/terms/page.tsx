import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/legal-page";
import { terms } from "@/content";

export const metadata: Metadata = {
  title: terms.metaTitle,
  description: terms.metaDescription,
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow={terms.eyebrow}
      title={terms.title}
      updated={terms.updated}
      intro={terms.intro}
      sections={terms.sections}
    />
  );
}
