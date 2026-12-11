import DigitalMarketingClient from "./digital-marketing-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { DIGITAL_MARKETING_FAQS } from "@/config/route-faqs";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/services/digital-marketing-communication",
  title: "Digital Marketing & Communications",
  description:
    "From social media and content marketing to performance campaigns and strategic communications, we help organisations communicate clearly and connect with their audiences across digital platforms.",
  image: "/images/digital-marketing/Image1.jpg",
  imageAlt: "Digital marketing and communications campaign team",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function DigitalMarketingPage() {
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
    faqs: DIGITAL_MARKETING_FAQS,
  });

  return (
    <>
      <StructuredDataScript data={jsonLd} />
      <DigitalMarketingClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
