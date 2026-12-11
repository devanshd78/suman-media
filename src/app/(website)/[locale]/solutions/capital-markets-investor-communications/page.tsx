import CapitalMarketsClient from "./capital-markets-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/solutions/capital-markets-investor-communications",
  title: "Capital Markets & Investor Communications",
  description:
    "Strategic SME and Mainboard IPO marketing, investor relations, digital roadshows, shareholder communications and financial public relations.",
  image: "/images/capital-market/capital-market-gallery-1.jpg",
  imageAlt: "Capital markets and investor communications showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function CapitalMarketsInvestorCommunicationsPage() {
  const { cmsPage, newsArticles, locale } = await getMarketingPageData(
    ROUTE_CONFIG.routePath,
  );
  const jsonLd = buildMarketingJsonLd({
    path: ROUTE_CONFIG.routePath,
    locale,
    title: cmsPage?.seo?.title?.trim() || ROUTE_CONFIG.title,
    description:
      cmsPage?.seo?.description?.trim() ||
      cmsPage?.heroDescription?.trim() ||
      ROUTE_CONFIG.description,
    image:
      cmsPage?.seo?.socialImageUrl || cmsPage?.heroImageUrl || ROUTE_CONFIG.image,
  });

  return (
    <>
      <StructuredDataScript data={jsonLd} />
      <CapitalMarketsClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
