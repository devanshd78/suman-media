import "server-only";
import type { Metadata } from "next";
import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { localizedPath } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import {
  createPageMetadata,
  DEFAULT_SOCIAL_IMAGE,
  DEFAULT_SOCIAL_IMAGE_ALT,
} from "@/lib/seo/metadata";
import {
  breadcrumbJsonLd,
  faqPageJsonLd,
  webPageJsonLd,
  type JsonLd,
} from "@/lib/seo/structured-data";
import {
  getFeaturedInsights,
  getMarketingPageByPath,
  getMarketingPageMetadata,
  getSiteSettings,
} from "@/sanity/lib/data";

export type MarketingRouteConfig = {
  routePath: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
};

export async function resolveMarketingMetadata(
  config: MarketingRouteConfig,
): Promise<Metadata> {
  const [cms, settings] = await Promise.all([
    getMarketingPageMetadata(config.routePath),
    getSiteSettings(),
  ]);

  const seo = cms?.seo;
  const title = seo?.title?.trim() || config.title;
  const description =
    seo?.description?.trim() || cms?.description?.trim() || config.description;
  const image =
    seo?.socialImageUrl ||
    cms?.heroImageUrl ||
    config.image ||
    settings?.defaultSocialImageUrl ||
    DEFAULT_SOCIAL_IMAGE;
  const imageAlt =
    seo?.socialImageAlt ||
    cms?.heroImageAlt ||
    config.imageAlt ||
    settings?.defaultSocialImageAlt ||
    DEFAULT_SOCIAL_IMAGE_ALT;

  return localizeMetadata(
    createPageMetadata(title, description, config.routePath, {
      canonical: seo?.canonicalUrl,
      image,
      imageAlt,
      noIndex: Boolean(seo?.noIndex) || !siteConfig.allowIndexing,
    }),
  );
}

export async function getMarketingPageData(routePath: string) {
  const [cmsPage, featuredInsights, locale] = await Promise.all([
    getMarketingPageByPath(routePath),
    getFeaturedInsights(),
    getLocale(),
  ]);

  const newsArticles =
    cmsPage?.newsSection?.featuredArticles?.length
      ? cmsPage.newsSection.featuredArticles
      : featuredInsights;

  return { cmsPage, newsArticles, locale };
}

export function buildMarketingJsonLd(input: {
  path: string;
  locale?: string;
  title: string;
  description: string;
  image?: string | null;
  type?: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  breadcrumbs?: Array<{ name: string; path: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  extra?: JsonLd[];
}): JsonLd[] {
  const resolveLocalePath = (targetPath: string) =>
    input.locale ? localizedPath(targetPath, input.locale) : targetPath;

  const breadcrumbs = (
    input.breadcrumbs ?? [
      { name: "Home", path: "/" },
      { name: input.title, path: input.path },
    ]
  ).map((crumb) => ({
    name: crumb.name,
    path: resolveLocalePath(crumb.path),
  }));

  const items: JsonLd[] = [
    webPageJsonLd({
      name: input.title,
      description: input.description,
      path: resolveLocalePath(input.path),
      type: input.type,
      image: input.image,
    }),
    breadcrumbJsonLd(breadcrumbs),
  ];

  if (input.faqs?.length) {
    items.push(faqPageJsonLd(input.faqs));
  }
  if (input.extra?.length) {
    items.push(...input.extra);
  }
  return items;
}
