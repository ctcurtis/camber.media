// Types for all editable site copy. Each `.mdx` file under `src/content`
// exports a `content` object that matches one of these shapes. Keeping the
// types here (separate from the copy) means non-technical editors only ever
// need to change the plain-text values inside the `.mdx` files.

export type HeroContent = {
  title: string;
  titleAccent: string;
  intro: string;
  primaryCta: string;
  secondaryCta: string;
  badgeTitle: string;
  badgeBody: string;
};

export type QuoteBannerContent = {
  quote: string;
  attribution: string;
};

export type IconBenefit = {
  title: string;
  description: string;
};

export type BenefitsContent = {
  items: IconBenefit[];
};

export type Stat = {
  value: string;
  label: string;
};

export type ProofContent = {
  heading: string;
  body: string;
  stats: Stat[];
  metrics: MetricsPanelContent;
};

export type MetricsPanelContent = {
  label: string;
  title: string;
  liveLabel: string;
  rangeLabel: string;
  chartAriaLabel: string;
  paidLegend: string;
  searchLegend: string;
  footnote: string;
};

export type ValueBannerContent = {
  lead: string;
  accent: string;
};

export type ServiceCard = {
  title: string;
  description: string;
};

export type ServicesContent = {
  label: string;
  heading: string;
  subtitle: string;
  cards: ServiceCard[];
};

export type WhyCamberContent = {
  eyebrow: string;
  pullQuote: string;
  body: string;
  stats: Stat[];
  footer: string;
};

export type CtaContent = {
  label: string;
  headingLine1: string;
  headingLine2: string;
  body: string;
  button: string;
  note: string;
};

export type NavLink = {
  label: string;
  href: string;
};

export type FooterColumn = {
  heading: string;
  links: NavLink[];
};

export type SiteContent = {
  logoAlt: string;
  headerCta: string;
  nav: NavLink[];
  footer: {
    tagline: string;
    columns: FooterColumn[];
    copyrightSuffix: string;
    note: string;
  };
  metadata: {
    title: string;
    description: string;
    ogTitle: string;
    ogDescription: string;
  };
};

export type LegalSectionContent = {
  heading: string;
  paragraphs: string[];
};

export type LegalContent = {
  eyebrow: string;
  title: string;
  updated: string;
  intro: string;
  metaTitle: string;
  metaDescription: string;
  sections: LegalSectionContent[];
};
