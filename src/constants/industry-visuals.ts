import { SECTORS } from "@/constants/industries";

/**
 * Industry photography for the services "Who we build for" section.
 *
 * Service pages label industries in slightly different words ("Healthcare",
 * "Healthcare & Digital Health", "Manufacturing & Logistics"…), so labels are
 * matched by keyword rather than exact text. Rules are checked in order and
 * the first hit wins, which is why a compound label resolves to the industry
 * it names first. The caption is the sector line from `SECTORS`, so the copy
 * stays in one place.
 */
export type IndustryVisual = {
  image: string;
  /** One line on what we build for this industry. */
  caption: string;
};

const RULES: readonly { match: RegExp; image: string; sector: string }[] = [
  { match: /manufactur/i, image: "manufacturing", sector: "Manufacturing" },
  { match: /health/i, image: "healthcare", sector: "Healthcare" },
  { match: /fmcg|consumer goods/i, image: "fmcg", sector: "FMCG" },
  { match: /enterprise/i, image: "enterprise", sector: "Enterprises" },
  { match: /hospitality/i, image: "hospitality", sector: "Hospitality" },
  { match: /education|e-?learning/i, image: "education", sector: "Education & eLearning" },
  { match: /retail|e-?commerce/i, image: "retail", sector: "Retail & eCommerce" },
  { match: /financ|bank|insurance/i, image: "finance", sector: "Finance & Insurance" },
  { match: /government|public sector/i, image: "government", sector: "Government & Public Sector" },
  { match: /professional services/i, image: "professional-services", sector: "Professional Services" },
  { match: /startup|saas|technology/i, image: "startups", sector: "Startups & Technology Companies" },
  { match: /logistic|transport/i, image: "logistics", sector: "Logistics & Transportation" },
  { match: /real estate|property/i, image: "real-estate", sector: "Real Estate" },
];

/** The photo and caption for an industry label, or `undefined` if none fits. */
export function getIndustryVisual(label: string): IndustryVisual | undefined {
  const rule = RULES.find(({ match }) => match.test(label));
  if (!rule) return undefined;
  return {
    image: `/industries/${rule.image}.webp`,
    caption: SECTORS.find(({ name }) => name === rule.sector)?.body ?? "",
  };
}
