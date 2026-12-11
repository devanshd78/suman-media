import MediaContentClient from "./media-content-syndication-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/services/media-content-syndication",
  title: "Media & Content Syndication",
  description:
    "Film, web series, documentary and branded storytelling production paired with strategic global licensing and multi-platform syndication.",
  image: "/images/media/beyond-the-frame.png",
  imageAlt: "Media and content production showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function MediaContentSyndicationPage() {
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
      <MediaContentClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
