import { LocalizedContent } from "@/components/localization/localized-server-content";
import { AboutPageContent } from "@/components/about/about-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { getHomePage } from "@/sanity/lib/data";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/about",
  title: "About Us",
  description:
    "Suman Entertainment & Media is building an integrated ecosystem across entertainment, content, digital platforms, technology and communications.",
  image: "/images/about/hero-office.webp",
  imageAlt: "Suman Entertainment office interior",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function AboutPage() {
  const [home, { cmsPage, newsArticles, locale }] = await Promise.all([
    getHomePage(),
    getMarketingPageData(ROUTE_CONFIG.routePath),
  ]);

  const effectiveHome =
    home || cmsPage?.newsSection || newsArticles.length > 0
      ? {
          ...home,
          _id: home?._id || "homePage",
          _updatedAt: home?._updatedAt || new Date().toISOString(),
          newsBlogsEyebrow:
            cmsPage?.newsSection?.eyebrow || home?.newsBlogsEyebrow,
          newsBlogsHeading:
            cmsPage?.newsSection?.heading || home?.newsBlogsHeading,
          newsBlogsCta: cmsPage?.newsSection?.cta || home?.newsBlogsCta,
          featuredNewsBlogs:
            home?.featuredNewsBlogs?.length
              ? home.featuredNewsBlogs
              : newsArticles,
        }
      : null;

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
    type: "AboutPage",
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <AboutPageContent home={effectiveHome} />
      </>
    </LocalizedContent>
  );
}
