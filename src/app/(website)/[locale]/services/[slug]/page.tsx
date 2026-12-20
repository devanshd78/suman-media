import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { ContentDetailPage } from "@/components/layout/content-detail-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createCmsMetadata, createNotFoundMetadata } from "@/lib/seo/metadata";
import { buildMarketingJsonLd } from "@/lib/seo/marketing-page";
import { getServiceBySlug } from "@/sanity/lib/data";

type ServicePageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug, true);

  if (!service) {
    return await localizeMetadata(createNotFoundMetadata("Service not found"));
  }
  return await localizeMetadata(createCmsMetadata(service, `/services/${slug}`));
}

export default async function ServicePage({ params }: ServicePageProps) {
  const { slug } = await params;
  const [service, locale] = await Promise.all([
    getServiceBySlug(slug),
    getLocale(),
  ]);

  if (!service) notFound();

  const jsonLd = buildMarketingJsonLd({
    path: `/services/${slug}`,
    locale,
    title: service.seo?.title?.trim() || service.title,
    description:
      service.seo?.description?.trim() ||
      service.description?.trim() ||
      service.title,
    image: service.seo?.socialImageUrl || service.imageUrl,
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <ContentDetailPage
          eyebrow="Service"
          title={service.title}
          description={service.description}
          backHref="/#capabilities"
          backLabel="View All Services"
        />
      </>
    </LocalizedContent>
  );
}
