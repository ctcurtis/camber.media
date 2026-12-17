// Typed access to all editable site copy.
//
// The plain text lives in the `.mdx` files in this folder — that's what
// content editors change. This module simply attaches the correct type to
// each file's `content` export so the rest of the app gets full type safety.

import { content as heroRaw } from "./hero.mdx";
import { content as quoteBannerRaw } from "./quote-banner.mdx";
import { content as benefitsRaw } from "./benefits.mdx";
import { content as proofRaw } from "./proof.mdx";
import { content as valueBannerRaw } from "./value-banner.mdx";
import { content as servicesRaw } from "./services.mdx";
import { content as whyCamberRaw } from "./why-camber.mdx";
import { content as ctaRaw } from "./cta.mdx";
import { content as siteRaw } from "./site.mdx";
import { content as privacyRaw } from "./privacy.mdx";
import { content as termsRaw } from "./terms.mdx";
import type {
  BenefitsContent,
  CtaContent,
  HeroContent,
  LegalContent,
  ProofContent,
  QuoteBannerContent,
  ServicesContent,
  SiteContent,
  ValueBannerContent,
  WhyCamberContent,
} from "./types";

export const hero = heroRaw as HeroContent;
export const quoteBanner = quoteBannerRaw as QuoteBannerContent;
export const benefits = benefitsRaw as BenefitsContent;
export const proof = proofRaw as ProofContent;
export const valueBanner = valueBannerRaw as ValueBannerContent;
export const services = servicesRaw as ServicesContent;
export const whyCamber = whyCamberRaw as WhyCamberContent;
export const cta = ctaRaw as CtaContent;
export const site = siteRaw as SiteContent;
export const privacy = privacyRaw as LegalContent;
export const terms = termsRaw as LegalContent;
