import CreatorEcosystemClient from "./talent-creator-ecosystem-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/services/talent-creator-ecosystem",
  title: "Talent and Creator Ecosystem",
  description:
    "Connecting artists, digital creators and brands through talent collaborations, festival showcases and strategic content partnerships.",
  image: "/images/creator-ecosystem/creator-ecosystem-gallery-1.png",
  imageAlt: "Artists and creators ecosystem showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function TalentCreatorEcosystemPage() {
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
      <CreatorEcosystemClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
