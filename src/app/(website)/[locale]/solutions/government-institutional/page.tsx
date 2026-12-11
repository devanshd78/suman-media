import { LocalizedContent } from "@/components/localization/localized-server-content";
import { GovernmentPage } from "@/components/solutions/government-institutional/government-institutional-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/solutions/government-institutional",
  title: "Government, PSU & Institutional Services",
  description:
    "Strategic communication, public awareness campaigns, tourism and heritage promotion, cultural documentation and institutional events.",
  image: "/images/government-institutional/hero-mosaic.jpg",
  imageAlt: "Government and institutional communication showcase",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function Page() {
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
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <GovernmentPage cmsPage={cmsPage} articles={newsArticles} />
      </>
    </LocalizedContent>
  );
}
