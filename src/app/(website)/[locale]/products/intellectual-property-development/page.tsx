import { LocalizedContent } from "@/components/localization/localized-server-content";
import { ProductPage } from "@/components/products/publications-and-intellectual-property/publications-and-intellectual-property-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/intellectual-property-development",
  title: "Intellectual Property Development",
  description:
    "Develop original ideas, entertainment formats and creative properties across content, platforms, licensing and distribution.",
  image: "/images/publications-and-intellectual-property/intellectual-property-hero.png",
  imageAlt: "Intellectual property development and storytelling formats",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function IntellectualPropertyPage() {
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
        <ProductPage kind="ip" cmsPage={cmsPage} articles={newsArticles} />
      </>
    </LocalizedContent>
  );
}
