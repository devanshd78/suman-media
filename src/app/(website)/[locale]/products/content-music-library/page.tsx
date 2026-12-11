import { LocalizedContent } from "@/components/localization/localized-server-content";
import { BrandLibraryPage } from "@/components/products/brand-solutions-and-content-library/brand-solutions-and-content-library-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/products/content-music-library",
  title: "Content & Music Library Management",
  description:
    "Discover film, music and cultural catalogues, publishing rights, synchronization and digital rights management.",
  image: "/images/brand-solutions-and-content-library/library-hero.jpg",
  imageAlt: "Curated film, music and cultural content library",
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
        <BrandLibraryPage kind="library" cmsPage={cmsPage} articles={newsArticles} />
      </>
    </LocalizedContent>
  );
}
