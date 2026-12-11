import { LocalizedContent } from "@/components/localization/localized-server-content";
import StreamingHeroSection from "@/components/products/ott-digital-streaming/streaming-hero-section";
import EntertainmentSection from "@/components/products/ott-digital-streaming/entertainment-section";
import StreamingContentSections from "@/components/products/ott-digital-streaming/streaming-content-sections";
import StreamingEcosystemSection from "@/components/products/ott-digital-streaming/streaming-ecosystem-section";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/ott-digital-platforms-streaming",
  title: "Abhijat Marathi OTT",
  description:
    "Abhijat Marathi OTT brings original Marathi shows, cinema, talk series and cultural storytelling to mobile, web and connected TV audiences.",
  image: "/images/fast-channel/abhijat-marathi-ott.webp",
  imageAlt: "Abhijat Marathi OTT streaming platform",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function AbhijatMarathiPage() {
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
      <main>
        <StructuredDataScript data={jsonLd} />
        <StreamingHeroSection />
        <EntertainmentSection />
        <StreamingContentSections />
        <StreamingEcosystemSection />
        <NewsBlogsSection
          revealText
          eyebrow={cmsPage?.newsSection?.eyebrow}
          heading={cmsPage?.newsSection?.heading}
          cta={cmsPage?.newsSection?.cta}
          articles={newsArticles}
        />
      </main>
    </LocalizedContent>
  );
}
