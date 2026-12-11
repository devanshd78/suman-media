import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import MonetizationHeroSection from "@/components/products/content-monetization/monetization-hero-section";
import RevenueModelsSection from "@/components/products/content-monetization/revenue-models-section";
import ContentCapabilitiesSection from "@/components/products/content-monetization/content-capabilities-section";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/content-monetization",
  title: "Monetization Model",
  description:
    "Turn films, music, digital shows and regional content libraries into sustainable revenue through AVOD, SVOD, TVOD and syndication models.",
  image: "/images/monetization/streaming-revenue-overview.png",
  imageAlt: "Content monetization revenue ecosystem",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function MonetisationPage() {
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
        <MonetizationHeroSection />
        <RevenueModelsSection />
        <ContentCapabilitiesSection />
        <NewsBlogsSection
          revealText
          eyebrow={cmsPage?.newsSection?.eyebrow}
          heading={cmsPage?.newsSection?.heading}
          cta={cmsPage?.newsSection?.cta}
          articles={newsArticles}
        />
        <PreFooterBanner type={6} />
      </>
    </LocalizedContent>
  );
}
