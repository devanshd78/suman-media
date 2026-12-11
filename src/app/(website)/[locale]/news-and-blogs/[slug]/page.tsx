import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { localizedPath } from "@/i18n/routing";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { NewsBlogDetail } from "@/components/news-and-blogs/news-blog-detail";
import {
  getReferenceArticle,
  REFERENCE_CAREERS_CTA,
  REFERENCE_FAQ,
} from "@/components/news-and-blogs/reference-content";
import { CareersCtaSection } from "@/components/landing/careers-cta-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ParallaxBlackSection } from "@/components/motion/parallax-black-section";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createCmsMetadata, createNotFoundMetadata } from "@/lib/seo/metadata";
import {
  articleJsonLd,
  breadcrumbJsonLd,
  faqPageJsonLd,
  type JsonLd,
} from "@/lib/seo/structured-data";
import {
  getNewsBlogBySlug,
  getNewsBlogsSharedContent,
} from "@/sanity/lib/news-and-blogs-data";

type NewsBlogPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({
  params,
}: NewsBlogPageProps): Promise<Metadata> {
  const { slug } = await params;
  const cmsArticle = await getNewsBlogBySlug(slug, true);
  const article = cmsArticle ?? getReferenceArticle(slug);

  if (!article) {
    return await localizeMetadata(createNotFoundMetadata("Article not found"));
  }
  return await localizeMetadata(
    createCmsMetadata(article, `/news-and-blogs/${slug}`),
  );
}

export default async function NewsBlogArticlePage({
  params,
}: NewsBlogPageProps) {
  const { slug } = await params;
  const [cmsArticle, shared, locale] = await Promise.all([
    getNewsBlogBySlug(slug),
    getNewsBlogsSharedContent(),
    getLocale(),
  ]);

  const article = cmsArticle ?? getReferenceArticle(slug);
  if (!article) notFound();

  const faq = shared?.faqSection?.items?.length ? shared.faqSection : REFERENCE_FAQ;
  const careersCta = shared?.careersCta?.heading
    ? shared.careersCta
    : REFERENCE_CAREERS_CTA;

  const faqs =
    faq.items?.filter(
      (item) => Boolean(item?.question?.trim() && item?.answer?.trim()),
    ) ?? [];

  const articlePath = localizedPath(`/news-and-blogs/${article.slug}`, locale);
  const structuredData: JsonLd[] = [
    articleJsonLd({
      headline: article.title,
      description: article.seo?.description?.trim() || article.excerpt,
      path: articlePath,
      image: article.seo?.socialImageUrl || article.imageUrl,
      datePublished: article.publishedAt,
      dateModified: article._updatedAt || article.publishedAt,
      authorName: article.author?.name || article.authorName,
    }),
    breadcrumbJsonLd([
      { name: "Home", path: localizedPath("/", locale) },
      { name: "News & Blogs", path: localizedPath("/news-and-blogs", locale) },
      { name: article.title, path: articlePath },
    ]),
    ...(faqs.length > 0 ? [faqPageJsonLd(faqs)] : []),
  ];

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={structuredData} />
        <NewsBlogDetail article={article} />
        <FaqSection content={faq} variant="newsAndBlogs" />
        <ParallaxBlackSection>
          <CareersCtaSection content={careersCta} />
        </ParallaxBlackSection>
      </>
    </LocalizedContent>
  );
}
