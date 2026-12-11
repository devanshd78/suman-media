import ContentDistributionClient from "./content-acquisition-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/solutions/content-acquisition-distribution",
  title: "Content Acquisition & Distribution",
  description:
    "Acquiring film, music and OTT rights and structuring multi-platform distribution and licensing across digital, television and global markets.",
  image:
    "/images/content-acquisition-and-distribution/content-acquisition-and-distribution-gallery-1.png",
  imageAlt: "Content acquisition and multi-platform distribution",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function ContentAcquisitionDistributionPage() {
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
      <ContentDistributionClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
