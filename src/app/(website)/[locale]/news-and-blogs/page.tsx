import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { NewsBlogsPage as NewsBlogsListing } from "@/components/news-and-blogs/news-blogs-page";
import {
  REFERENCE_CAREERS_CTA,
  REFERENCE_FAQ,
  REFERENCE_POSTS,
} from "@/components/news-and-blogs/reference-content";
import { CareersCtaSection } from "@/components/landing/careers-cta-section";
import { FaqSection } from "@/components/landing/faq-section";
import { ParallaxBlackSection } from "@/components/motion/parallax-black-section";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildMarketingJsonLd } from "@/lib/seo/marketing-page";
import {
  getNewsBlogs,
  getNewsBlogsSharedContent,
} from "@/sanity/lib/news-and-blogs-data";

const NEWS_TITLE = "News & Blogs";
const NEWS_DESCRIPTION =
  "Read the latest news, stories, updates, events and press coverage from Suman Media & Entertainment.";
const NEWS_IMAGE = "/cannes/cannes-red-carpet-group-01.jpg";

export async function generateMetadata() {
  return localizeMetadata(
    createPageMetadata(NEWS_TITLE, NEWS_DESCRIPTION, "/news-and-blogs", {
      image: NEWS_IMAGE,
      imageAlt: "Abhijat Marathi at Cannes 2026",
    }),
  );
}

export default async function NewsAndBlogsPage() {
  const [cmsPosts, shared, locale] = await Promise.all([
    getNewsBlogs(),
    getNewsBlogsSharedContent(),
    getLocale(),
  ]);

  const posts = cmsPosts.length > 0 ? cmsPosts : REFERENCE_POSTS;
  const faq = shared?.faqSection?.items?.length ? shared.faqSection : REFERENCE_FAQ;
  const careersCta = shared?.careersCta?.heading
    ? shared.careersCta
    : REFERENCE_CAREERS_CTA;

  const faqs =
    faq.items?.filter(
      (item) => Boolean(item?.question?.trim() && item?.answer?.trim()),
    ) ?? [];

  const jsonLd = buildMarketingJsonLd({
    path: "/news-and-blogs",
    locale,
    title: NEWS_TITLE,
    description: NEWS_DESCRIPTION,
    image: posts[0]?.imageUrl || NEWS_IMAGE,
    type: "CollectionPage",
    faqs,
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <NewsBlogsListing posts={posts} />
        <FaqSection content={faq} variant="newsAndBlogs" />
        <ParallaxBlackSection>
          <CareersCtaSection content={careersCta} />
        </ParallaxBlackSection>
      </>
    </LocalizedContent>
  );
}
