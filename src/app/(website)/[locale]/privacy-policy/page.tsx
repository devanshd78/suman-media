import { LegalPage } from "@/components/legal/legal-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import {
  buildMarketingJsonLd,
  getMarketingPageData,
  resolveMarketingMetadata,
} from "@/lib/seo/marketing-page";

const ROUTE_CONFIG = {
  routePath: "/privacy-policy",
  title: "Privacy Policy",
  description: "How information is handled on the Suman Entertainment & Media website.",
} as const;

export async function generateMetadata() {
  return resolveMarketingMetadata(ROUTE_CONFIG);
}

export default async function Page() {
  const { cmsPage, locale } = await getMarketingPageData(ROUTE_CONFIG.routePath);
  const jsonLd = buildMarketingJsonLd({
    path: ROUTE_CONFIG.routePath,
    locale,
    title: cmsPage?.seo?.title?.trim() || ROUTE_CONFIG.title,
    description:
      cmsPage?.seo?.description?.trim() ||
      cmsPage?.heroDescription?.trim() ||
      ROUTE_CONFIG.description,
    image: cmsPage?.seo?.socialImageUrl || cmsPage?.heroImageUrl,
  });

  return (
    <>
      <StructuredDataScript data={jsonLd} />
      <LegalPage kind="privacy" />
    </>
  );
}
