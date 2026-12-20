"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LocalizedContent } from "@/components/localization/localized-content";
import { IntersectionReveal } from "@/components/motion/intersection-reveal";
import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import {
  LANDING_BRAND_TESTIMONIALS,
  type LandingBrandTestimonial,
} from "@/data/brand-testimonials";
import { plusJakartaSans as inter } from "@/lib/fonts";
import type { CmsStoryBanner, CmsTestimonialSection } from "@/types/cms";

const PLACEHOLDER_COMPANY_NAMES = new Set([
  "automation anywhere",
]);

const LEGACY_GENERIC_QUOTE =
  "From creating original content and building digital platforms to strategic communications and global distribution, our integrated capabilities help businesses, creators, governments, and brands grow through media and technology.";

const FADING_DIVIDER_STYLE = {
  background:
    "linear-gradient(90deg, rgba(102, 102, 102, 0.00) 0%, rgba(102, 102, 102, 0.28) 18%, rgba(102, 102, 102, 0.28) 82%, rgba(102, 102, 102, 0.00) 100%)",
} as const;

function resolveBrandTestimonials(
  cms?: CmsTestimonialSection | null,
): LandingBrandTestimonial[] {
  const cmsQuote = cms?.quote?.trim() || "";
  const cmsPerson = cms?.personName?.trim() || "";
  const cmsRole = cms?.personRole?.trim() || "";
  const cmsCompany = cms?.companyName?.trim() || "";

  const isPlaceholderCms =
    !cmsQuote ||
    !cmsPerson ||
    cmsQuote === LEGACY_GENERIC_QUOTE ||
    PLACEHOLDER_COMPANY_NAMES.has(cmsCompany.toLowerCase());

  if (isPlaceholderCms || !cms?.companyLogoUrl) {
    return [...LANDING_BRAND_TESTIMONIALS];
  }

  return [
    {
      id: "cms-brand-testimonial",
      brandName: cmsCompany || "Partner Brand",
      brandLogoUrl: cms.companyLogoUrl,
      brandLogoAlt:
        cms.companyLogoAlt?.trim() || cmsCompany || "Partner brand logo",
      width: 180,
      height: 76,
      darkOnLight: false,
      topSizeClass: "h-[4.5rem] w-[14rem] sm:h-[5rem] sm:w-[16rem]",
      stripSizeClass: "h-[3.4rem] sm:h-[3.85rem] max-w-[11rem]",
      quote: cmsQuote,
      authorLabel: cmsPerson,
      roleLabel: cmsRole || cmsCompany || "Partner",
    },
    ...LANDING_BRAND_TESTIMONIALS.slice(1),
  ];
}

export function TestimonialSection({
  testimonial,
  story,
}: {
  testimonial?: CmsTestimonialSection | null;
  story?: CmsStoryBanner | null;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const items = resolveBrandTestimonials(testimonial);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const safeIndex = activeIndex % items.length;
  const current = items[safeIndex];

  useEffect(() => {
    if (prefersReducedMotion || paused || items.length < 2) {
      return;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % items.length);
    }, 12000);

    return () => window.clearInterval(timer);
  }, [items.length, paused, prefersReducedMotion]);

  const storyEyebrow = story?.eyebrow?.trim() || "JOIN ABHIJAT MARATHI";
  const storyHeading =
    story?.heading?.trim() ||
    "Have a story worth telling? Let's bring it to the world.";
  const storyCtaLabel = story?.cta?.label?.trim() || "Join as a Partner";
  const storyCtaHref = story?.cta?.href?.trim() || "/contact";

  const hasStory = Boolean(story?.imageUrl || story?.heading?.trim());

  return (
    <LocalizedContent>
      <>
        <section
          id="testimonial"
          data-motion-managed
          aria-label="Client testimonial"
          className="landing-section-transition relative w-full bg-white pb-16 sm:pb-20 lg:pb-[6.25rem]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false);
            }
          }}
        >
          <IntersectionReveal className="testimonial-body box-border flex w-full flex-col items-center justify-center px-[clamp(1.25rem,4vw,4rem)] py-16 text-center sm:py-20 lg:py-[6.25rem]">
            <div className="flex w-full max-w-[72rem] flex-col items-center">
              {/* Locked-height grid keeps padding identical across all 5 brand testimonials */}
              <div className="grid w-full place-items-center">
                {items.map((item) => (
                  <div
                    key={`sizer-${item.id}`}
                    aria-hidden="true"
                    className="invisible pointer-events-none select-none col-start-1 row-start-1 flex w-full flex-col items-center"
                  >
                    <div className={item.topSizeClass} />
                    <blockquote className="mt-8 w-full max-w-[42rem] sm:mt-9">
                      <p
                        className={`testimonial-quote ${inter.className} m-0 mx-auto w-full text-center text-[1rem] font-normal leading-[1.5rem]`}
                      >
                        “{item.quote}”
                      </p>
                    </blockquote>
                    <p
                      className={`${inter.className} m-0 mt-5 text-center text-[0.875rem] leading-[1.375rem] sm:text-[1rem] sm:leading-[1.5rem]`}
                    >
                      <strong className="font-semibold">
                        {item.authorLabel}
                      </strong>{" "}
                      <span>{item.roleLabel}</span>
                    </p>
                  </div>
                ))}

                <div className="col-start-1 row-start-1 flex w-full flex-col items-center">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={current.id}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, y: 10 }
                      }
                      animate={{ opacity: 1, y: 0 }}
                      exit={
                        prefersReducedMotion ? undefined : { opacity: 0, y: -8 }
                      }
                      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                      className="flex w-full flex-col items-center"
                    >
                      {/* ACTIVE BRAND LOGO */}
                      <div
                        className={`relative flex items-center justify-center ${current.topSizeClass}`}
                      >
                        <img
                          src={current.brandLogoUrl}
                          alt={current.brandLogoAlt}
                          width={current.width}
                          height={current.height}
                          loading="eager"
                          decoding="async"
                          className={`max-h-full w-auto max-w-full object-contain ${
                            current.darkOnLight
                              ? "brightness-0 contrast-200"
                              : ""
                          }`.trim()}
                        />
                      </div>

                      {/* QUOTE */}
                      <blockquote className="mt-8 w-full max-w-[42rem] sm:mt-9">
                        <p
                          className={`testimonial-quote ${inter.className} m-0 mx-auto w-full text-center text-[1rem] font-normal leading-[1.5rem] text-[#969696]`}
                          style={{
                            fontFeatureSettings: '"liga" off, "clig" off',
                          }}
                        >
                          “{current.quote}”
                        </p>
                      </blockquote>

                      {/* BRAND ROLE / ATTRIBUTION */}
                      <p
                        className={`${inter.className} m-0 mt-5 text-center text-[0.875rem] leading-[1.375rem] text-[#1A1A1A] sm:text-[1rem] sm:leading-[1.5rem]`}
                        style={{
                          fontFeatureSettings: '"liga" off, "clig" off',
                        }}
                      >
                        <strong className="font-semibold text-[#1A1A1A]">
                          {current.authorLabel}
                        </strong>{" "}
                        <span className="font-normal text-[#4A4A4A]">
                          {current.roleLabel}
                        </span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </IntersectionReveal>

          {/* STATIC 5-BRAND STRIP BOUNDED BY TWO FADING HORIZONTAL BORDERS */}
          <div
            data-landing-parallax-layer="reverse"
            className="mx-auto w-full max-w-[90rem] px-[clamp(1.25rem,4vw,4rem)]"
          >
            {/* TOP HORIZONTAL FADING LINE */}
            <div
              aria-hidden="true"
              className="h-px w-full"
              style={FADING_DIVIDER_STYLE}
            />

            <div
              role="tablist"
              aria-label="Select brand testimonial"
              className="relative mx-auto grid min-h-[8.5rem] w-full grid-cols-2 items-stretch justify-items-center gap-x-8 gap-y-2 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-12"
            >
              {items.map((item, index) => {
                const isActive = index === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={item.brandName}
                    onClick={() => setActiveIndex(index)}
                    className="group relative flex w-full cursor-pointer items-center justify-center bg-transparent px-2 py-8 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8F6C1A]/40"
                  >
                    <img
                      src={item.brandLogoUrl}
                      alt={item.brandLogoAlt}
                      width={item.width}
                      height={item.height}
                      loading="eager"
                      decoding="async"
                      className={`w-auto object-contain transition-all duration-300 ${item.stripSizeClass} ${
                        isActive
                          ? item.darkOnLight
                            ? "opacity-100 brightness-0 contrast-200 grayscale-0"
                            : "opacity-100 grayscale-0"
                          : item.darkOnLight
                            ? "opacity-45 brightness-0 group-hover:opacity-100"
                            : "opacity-65 grayscale group-hover:opacity-100 group-hover:grayscale-0"
                      }`}
                    />

                    {/* ACTIVE BORDER BELOW CURRENTLY SHOWN BRAND */}
                    {isActive ? (
                      <motion.span
                        layoutId="testimonial-active-brand-border"
                        aria-hidden="true"
                        transition={
                          prefersReducedMotion
                            ? { duration: 0 }
                            : {
                                type: "spring",
                                stiffness: 300,
                                damping: 30,
                              }
                        }
                        className="pointer-events-none absolute inset-x-0 -bottom-px flex flex-col items-center"
                      >
                        <span
                          className="block h-3 w-4/5"
                          style={{
                            background:
                              "radial-gradient(ellipse at bottom center, rgba(143, 108, 26, 0.16) 0%, rgba(143, 108, 26, 0.00) 72%)",
                          }}
                        />
                        <span
                          className="block h-[2px] w-4/5"
                          style={{
                            background:
                              "linear-gradient(90deg, rgba(143, 108, 26, 0.00) 0%, #8F6C1A 25%, #C9A23F 50%, #8F6C1A 75%, rgba(143, 108, 26, 0.00) 100%)",
                          }}
                        />
                      </motion.span>
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* BOTTOM HORIZONTAL FADING LINE */}
            <div
              aria-hidden="true"
              className="h-px w-full"
              style={FADING_DIVIDER_STYLE}
            />
          </div>
        </section>

        {hasStory ? (
          <PreFooterBanner
            type={2}
            content={{
              heading: storyHeading,
              eyebrow: storyEyebrow,
              imageUrl:
                story?.imageUrl || "/images/join-as-partner-background.png",
              imageAlt: story?.imageAlt || "",
              cta: { label: storyCtaLabel, href: storyCtaHref },
              badgeUrl: story?.badgeUrl || "",
              badgeAlt: story?.badgeAlt || "",
            }}
          />
        ) : null}
      </>
    </LocalizedContent>
  );
}
