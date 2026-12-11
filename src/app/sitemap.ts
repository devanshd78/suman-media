import type { MetadataRoute } from "next";
import { websitePageList, canonicalWebsitePath } from "@/config/website-routes";
import legacyPaths from "@/config/legacy-path-redirects.json";
import { localizedPath } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { REFERENCE_POSTS } from "@/components/news-and-blogs/reference-content";
import {
  getSitemapDocuments,
  getSitemapMarketingPages,
} from "@/sanity/lib/data";
import type { CmsSitemapDocument } from "@/types/cms";

export const dynamic = "force-dynamic";

const staticPagePaths = websitePageList.map((page) =>
  page.path === "/" ? "/" : page.path,
);
const staticPathSet = new Set(staticPagePaths);
const legacyAliasSet = new Set(Object.keys(legacyPaths));

function documentPath(document: CmsSitemapDocument): string | null {
  switch (document._type) {
    case "service": {
      const target = `/services/${document.slug}`;
      if (staticPathSet.has(target) || legacyAliasSet.has(target)) return null;
      return target;
    }
    case "post":
      return `/news-and-blogs/${document.slug}`;
    default:
      return null;
  }
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cmsDocuments, marketingPages] = await Promise.all([
    getSitemapDocuments(),
    getSitemapMarketingPages(),
  ]);

  const marketingMetaByPath = new Map(
    marketingPages.map((item) => [canonicalWebsitePath(item.routePath), item]),
  );

  const staticEntries: MetadataRoute.Sitemap = staticPagePaths
    .filter((routePath) => !marketingMetaByPath.get(routePath)?.noIndex)
    .map((routePath) => {
      const cmsMeta = marketingMetaByPath.get(routePath);
      return {
        url: new URL(routePath, siteConfig.url).toString(),
        ...(cmsMeta?._updatedAt
          ? { lastModified: new Date(cmsMeta._updatedAt) }
          : {}),
        changeFrequency: routePath === "/" ? ("weekly" as const) : ("monthly" as const),
        priority: routePath === "/" ? 1 : 0.7,
      };
    });

  const cmsPostCount = cmsDocuments.filter((doc) => doc._type === "post").length;
  const fallbackPosts: MetadataRoute.Sitemap =
    cmsPostCount === 0
      ? REFERENCE_POSTS.map((post) => ({
          url: new URL(`/news-and-blogs/${post.slug}`, siteConfig.url).toString(),
          lastModified: new Date(post.publishedAt),
          changeFrequency: "weekly" as const,
          priority: 0.7,
        }))
      : [];

  const dynamicEntries: MetadataRoute.Sitemap = cmsDocuments
    .map((document) => {
      const path = documentPath(document);
      if (!path) return null;
      return {
        url: new URL(path, siteConfig.url).toString(),
        lastModified: new Date(document._updatedAt),
        changeFrequency:
          document._type === "post" ? ("weekly" as const) : ("monthly" as const),
        priority: document._type === "post" ? 0.7 : 0.8,
      };
    })
    .filter((entry): entry is NonNullable<typeof entry> => entry !== null);

  const deduped = Array.from(
    new Map(
      [...staticEntries, ...dynamicEntries, ...fallbackPosts].map((entry) => [
        canonicalWebsitePath(new URL(entry.url).pathname),
        entry,
      ]),
    ).values(),
  );

  return deduped.flatMap((entry) => {
    const path = canonicalWebsitePath(new URL(entry.url).pathname);
    const enUrl = new URL(localizedPath(path, "en"), siteConfig.url).toString();
    const mrUrl = new URL(localizedPath(path, "mr"), siteConfig.url).toString();
    const languages = { en: enUrl, mr: mrUrl, "x-default": enUrl };
    return (["en", "mr"] as const).map((locale) => ({
      ...entry,
      url: locale === "en" ? enUrl : mrUrl,
      alternates: { languages },
    }));
  });
}
