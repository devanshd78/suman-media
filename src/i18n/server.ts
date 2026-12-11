import "server-only";
import { cache } from "react";
import { getLocale } from "next-intl/server";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { DEFAULT_SOCIAL_IMAGE, DEFAULT_SOCIAL_IMAGE_ALT } from "@/lib/seo/metadata";
import { sanityClient } from "@/sanity/lib/client";
import { getSiteSettings } from "@/sanity/lib/data";
import { localizedPath } from "./routing";
import { normalizeMessage, translateText, type TranslationDictionary } from "./translate";

export const getEditorialTranslations = cache(async (): Promise<TranslationDictionary> => {
  if (!sanityClient) return {};
  try {
    const entries = await sanityClient.fetch<Array<{ english: string; marathi: string }>>(
      '*[_type == "siteTranslation" && !(_id in path("drafts.**"))]{english, marathi}',
      {}, { next: { revalidate: 60, tags: ["siteTranslation"] } },
    );
    return Object.fromEntries(entries.filter((entry) => entry.english?.trim() && entry.marathi?.trim()).map((entry) => [normalizeMessage(entry.english), entry.marathi]));
  } catch {
    return {};
  }
});

function hasImages(images: unknown): boolean {
  if (!images) return false;
  if (Array.isArray(images)) return images.length > 0;
  return true;
}

export async function localizeMetadata(metadata: Metadata): Promise<Metadata> {
  const [locale, dictionary] = await Promise.all([
    getLocale(),
    getEditorialTranslations(),
  ]);
  const t = (text: string) => translateText(text, locale, dictionary);
  const localizeImages = <T,>(images: T): T => {
    if (Array.isArray(images)) return images.map(localizeImages) as T;
    if (images && typeof images === "object" && "alt" in images && typeof images.alt === "string") {
      return { ...images, alt: t(images.alt) };
    }
    return images;
  };

  let fallbackSocialImage: string | undefined;
  let fallbackSocialAlt: string | undefined;
  if (!hasImages(metadata.openGraph?.images) || !hasImages(metadata.twitter?.images)) {
    const settings = await getSiteSettings();
    fallbackSocialImage = new URL(
      settings?.defaultSocialImageUrl?.trim() || DEFAULT_SOCIAL_IMAGE,
      siteConfig.url,
    ).toString();
    fallbackSocialAlt = t(
      settings?.defaultSocialImageAlt?.trim() || DEFAULT_SOCIAL_IMAGE_ALT,
    );
  }

  const rawCanonical = String(metadata.alternates?.canonical ?? "/");
  let isExternalCanonical = false;
  let path = rawCanonical;
  if (rawCanonical.startsWith("http://") || rawCanonical.startsWith("https://")) {
    const canonicalUrl = new URL(rawCanonical);
    isExternalCanonical = canonicalUrl.origin !== new URL(siteConfig.url).origin;
    path = canonicalUrl.pathname;
  }

  const resolvedCanonical = isExternalCanonical
    ? rawCanonical
    : localizedPath(path, locale);
  const title =
    typeof metadata.title === "string"
      ? t(metadata.title)
      : metadata.title
        ? (Object.fromEntries(
            Object.entries(metadata.title).map(([key, value]) => [
              key,
              typeof value === "string" ? t(value) : value,
            ]),
          ) as Metadata["title"])
        : metadata.title;

  const openGraphImages = hasImages(metadata.openGraph?.images)
    ? localizeImages(metadata.openGraph?.images)
    : fallbackSocialImage
      ? [{ url: fallbackSocialImage, ...(fallbackSocialAlt ? { alt: fallbackSocialAlt } : {}) }]
      : undefined;

  const twitterImages = hasImages(metadata.twitter?.images)
    ? localizeImages(metadata.twitter?.images)
    : fallbackSocialImage
      ? [fallbackSocialImage]
      : undefined;

  return {
    ...metadata,
    title,
    description: metadata.description ? t(metadata.description) : metadata.description,
    alternates: {
      ...metadata.alternates,
      canonical: resolvedCanonical,
      languages: {
        en: localizedPath(path, "en"),
        mr: localizedPath(path, "mr"),
        "x-default": localizedPath(path, "en"),
      },
    },
    openGraph: metadata.openGraph
      ? {
          ...metadata.openGraph,
          ...(openGraphImages ? { images: openGraphImages } : {}),
          siteName: metadata.openGraph.siteName ? t(metadata.openGraph.siteName) : undefined,
          title:
            typeof metadata.openGraph.title === "string"
              ? t(metadata.openGraph.title)
              : metadata.openGraph.title,
          description: metadata.openGraph.description
            ? t(metadata.openGraph.description)
            : undefined,
          url: localizedPath(path, locale),
          locale: locale === "mr" ? "mr_IN" : "en_IN",
          alternateLocale: locale === "mr" ? "en_IN" : "mr_IN",
        }
      : undefined,
    twitter: metadata.twitter
      ? {
          ...metadata.twitter,
          ...(twitterImages ? { images: twitterImages } : {}),
          title:
            typeof metadata.twitter.title === "string"
              ? t(metadata.twitter.title)
              : metadata.twitter.title,
          description: metadata.twitter.description
            ? t(metadata.twitter.description)
            : undefined,
        }
      : undefined,
  };
}
