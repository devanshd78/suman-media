import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { localizedPath } from "@/i18n/routing";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { CareersSection } from "@/components/careers/careers-section";
import { CareersValuesSection } from "@/components/careers/careers-values-section";
import { CareerOpenings } from "@/components/careers/career-openings";
import { FALLBACK_OPENINGS } from "@/components/careers/openings-data";
import { CareersPartnerCta } from "@/components/careers/careers-partner-cta";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildMarketingJsonLd } from "@/lib/seo/marketing-page";
import { jobPostingJsonLd } from "@/lib/seo/structured-data";
import {
  getCareerOpenings,
  getCareersCulture,
  getCareersPartnerCta,
} from "@/sanity/lib/data";

const CAREERS_TITLE = "Careers";
const CAREERS_DESCRIPTION =
  "Explore career opportunities with Suman Media & Entertainment.";
const CAREERS_IMAGE = "/images/careers/workplace-gallery-1.jpg";

export async function generateMetadata() {
  return localizeMetadata(
    createPageMetadata(CAREERS_TITLE, CAREERS_DESCRIPTION, "/careers", {
      image: CAREERS_IMAGE,
      imageAlt: "Careers at Suman Entertainment & Media",
    }),
  );
}

export default async function CareersPage() {
  const [cmsCulture, openings, partnerCta, locale] = await Promise.all([
    getCareersCulture(),
    getCareerOpenings(),
    getCareersPartnerCta(),
    getLocale(),
  ]);

  const activeJobs = openings.length > 0 ? openings : FALLBACK_OPENINGS;
  const jobsJsonLd = activeJobs.map((job) =>
    jobPostingJsonLd({
      title: job.title,
      description: [
        job.description,
        ...(job.responsibilities ?? []),
        ...(job.requirements ?? []),
      ].join(" "),
      path: `${localizedPath("/careers", locale)}#${job._key}`,
      datePosted: "2026-08-01",
      employmentType: "FULL_TIME",
      location: job.location,
    }),
  );

  const jsonLd = buildMarketingJsonLd({
    path: "/careers",
    locale,
    title: CAREERS_TITLE,
    description: CAREERS_DESCRIPTION,
    image: CAREERS_IMAGE,
    extra: jobsJsonLd,
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <main className="relative mx-auto w-full max-w-full overflow-x-clip bg-white">
          <CareersSection />
          <CareersValuesSection cmsCulture={cmsCulture} />
          <CareerOpenings openings={openings} />
          <CareersPartnerCta content={partnerCta} />
        </main>
      </>
    </LocalizedContent>
  );
}
