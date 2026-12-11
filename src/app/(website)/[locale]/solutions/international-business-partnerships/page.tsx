import InternationalBusinessClient from "./international-business-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/solutions/international-business-partnerships",
  title: "International Business & Partnerships",
  description:
    "Building international opportunities through co-productions, film festivals, global distribution, strategic alliances and market representation.",
  image: "/images/business/international-business-hero.png",
  imageAlt: "International media business and festival partnerships",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function InternationalBusinessPartnershipsPage() {
  const { cmsPage, locale } = await getMarketingPageData(ROUTE_CONFIG.routePath);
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
      <InternationalBusinessClient cmsPage={cmsPage} />
    </>
  );
}
