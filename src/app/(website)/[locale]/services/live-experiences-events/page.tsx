import EventClient from "./live-experiences-events-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/services/live-experiences-events",
  title: "Events and Experiences",
  description:
    "Concerts, cultural festivals, corporate launches, award shows and experiential brand activations designed for live and digital audiences.",
  image: "/images/event-experience/event-experience-background.jpg",
  imageAlt: "Live cultural events and experiences showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function LiveExperiencesEventsPage() {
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
      <EventClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
