import AiEmergingTechnologyClient from "./ai-emerging-technology-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/ai-emerging-technology",
  title: "AI & Emerging Technology",
  description:
    "Explore AI-driven media solutions for content discovery, recommendations, translation, digital publishing, archiving and knowledge systems.",
  image: "/images/government/content-discovery.png",
  imageAlt: "AI content discovery and emerging technology showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function AiEmergingTechnologyPage() {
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
      <AiEmergingTechnologyClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
