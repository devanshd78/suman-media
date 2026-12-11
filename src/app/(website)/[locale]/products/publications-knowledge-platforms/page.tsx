import { LocalizedContent } from "@/components/localization/localized-server-content";
import { ProductPage } from "@/components/products/publications-and-intellectual-property/publications-and-intellectual-property-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/publications-knowledge-platforms",
  title: "Publications & Knowledge Platforms",
  description:
    "From digital publishing and research reports to industry insights and knowledge platforms, turn information into useful, accessible knowledge.",
  image: "/images/publications-and-intellectual-property/publication-hero.png",
  imageAlt: "Publications and digital knowledge platforms",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function PublicationsPage() {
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
        <ProductPage kind="publication" cmsPage={cmsPage} articles={newsArticles} />
      </>
    </LocalizedContent>
  );
}
