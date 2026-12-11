import { LocalizedContent } from "@/components/localization/localized-server-content";
import { FastChannelPage } from "@/components/products/fast-channel/fast-channel-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/fast-channel",
  title: "FAST Channel",
  description:
    "Explore Suman Entertainment & Media's always-on channel ecosystem across movies, music, Marathi culture, devotion and entertainment for connected TV and digital audiences.",
  image: "/images/fast-channel/abhijat-marathi-ott.webp",
  imageAlt: "Abhijat Marathi OTT channel artwork",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function FastChannelRoute() {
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
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <FastChannelPage />
      </>
    </LocalizedContent>
  );
}
