import { LocalizedContent } from "@/components/localization/localized-server-content";
import { PartnerPageContent } from "@/components/partners/partner-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/partners",
  title: "Become a Partner",
  description:
    "Partner with Suman Media & Entertainment across films, music, OTT, content, distribution, technology and strategic media opportunities.",
  image: "/images/careers/workplace-gallery-4.jpg",
  imageAlt: "Film production team at work",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function PartnersPage() {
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
        <PartnerPageContent />
      </>
    </LocalizedContent>
  );
}
