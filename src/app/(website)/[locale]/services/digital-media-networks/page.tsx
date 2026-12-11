import DigitalMediaNetworksClient from "./digital-media-networks-client";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { DIGITAL_MEDIA_NETWORKS_FAQS } from "@/config/route-faqs";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/services/digital-media-networks",
  title: "Digital Media Networks",
  description:
    "Building and growing digital media networks through YouTube channel management, creator partnerships, digital publishing and audience growth.",
  image: "/images/degital-media-networks/Image1.png",
  imageAlt: "Digital media networks channel ecosystem",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function DigitalMediaNetworksPage() {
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
    faqs: DIGITAL_MEDIA_NETWORKS_FAQS,
  });

  return (
    <>
      <StructuredDataScript data={jsonLd} />
      <DigitalMediaNetworksClient cmsPage={cmsPage} newsArticles={newsArticles} />
    </>
  );
}
