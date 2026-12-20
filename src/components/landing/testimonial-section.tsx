"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { LocalizedContent } from "@/components/localization/localized-content";
import { IntersectionReveal } from "@/components/motion/intersection-reveal";
import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import Image from "@/components/ui/image";
import {
  BRAND_TESTIMONIALS,
  type BrandTestimonial,
} from "@/data/brand-testimonials";
import { plusJakartaSans as inter } from "@/lib/fonts";
import type { CmsStoryBanner, CmsTestimonialSection } from "@/types/cms";

const PLACEHOLDER_COMPANY_NAMES = new Set([
  "automation anywhere",
  "nh studioz",
]);

const PLACEHOLDER_PERSON_NAMES = new Set(["aarav mehta"]);

const LEGACY_GENERIC_QUOTE =
  "From creating original content and building digital platforms to strategic communications and global distribution, our integrated capabilities help businesses, creators, governments, and brands grow through media and technology.";

const STATIC_TESTIMONIAL_LOGOS = [
  {
    id: "house-of-maharashtra",
    alt: "House of Maharashtra",
    src: "/images/landing/partners/client-house-of-maharashtra.svg",
    width: 162,
    height: 96,
    darkOnLight: false,
    heightClass: "h-[2.6rem]",
  },
  {
    id: "festival-de-cannes",
    alt: "Festival de Cannes",
    src: "/images/landing/partners/client-festival-de-cannes.svg",
    width: 176,
    height: 88,
    darkOnLight: true,
    heightClass: "h-[2.4rem]",
  },
  {
    id: "absolut",
    alt: "Absolut",
    src: "/images/landing/partners/client-absolut.svg",
    width: 226,
    height: 96,
    darkOnLight: false,
    heightClass: "h-[1.75rem]",
  },
  {
    id: "amatya-investments",
    alt: "Amatya Investments",
    src: "/images/landing/partners/client-amatya-investments-light.svg",
    width: 62,
    height: 87,
    darkOnLight: false,
    heightClass: "h-[2.5rem]",
  },
  {
    id: "bodhi-tree",
    alt: "Bodhi Tree",
    src: "/images/landing/partners/client-bodhi-tree.svg",
    width: 143,
    height: 48,
    darkOnLight: false,
    heightClass: "h-[2rem]",
  },
] as const;

const FADING_DIVIDER_STYLE = {
  background:
    "linear-gradient(90deg, rgba(102, 102, 102, 0.00) 0%, rgba(102, 102, 102, 0.28) 18%, rgba(102, 102, 102, 0.28) 82%, rgba(102, 102, 102, 0.00) 100%)",
} as const;

function resolveTestimonials(
  cms?: CmsTestimonialSection | null,
): BrandTestimonial[] {
  const cmsQuote = cms?.quote?.trim() || "";
  const cmsPerson = cms?.personName?.trim() || "";
  const cmsRole = cms?.personRole?.trim() || "";
  const cmsCompany = cms?.companyName?.trim() || "";

  const isPlaceholderCms =
    !cmsQuote ||
    !cmsPerson ||
    cmsQuote === LEGACY_GENERIC_QUOTE ||
    PLACEHOLDER_PERSON_NAMES.has(cmsPerson.toLowerCase()) ||
    PLACEHOLDER_COMPANY_NAMES.has(cmsCompany.toLowerCase());

  if (isPlaceholderCms) {
    return [...BRAND_TESTIMONIALS];
  }

  return [
    {
      id: "cms-testimonial",
      quote: cmsQuote,
      name: cmsPerson,
      role: cmsRole || cmsCompany || "Partner",
      avatar: "/images/about/deesha-katkar.webp",
      brandName: cmsCompany || "Suman Entertainment & Media",
      brandLogoUrl:
        cms?.companyLogoUrl || "/images/landing/abhijat-marathi-ott-hero-logo.png",
      brandLogoAlt:
        cms?.companyLogoAlt?.trim() ||
        cmsCompany ||
        "Suman Entertainment & Media",
    },
    ...BRAND_TESTIMONIALS,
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
  const items = resolveTestimonials(testimonial);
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
    }, 6500);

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
              {/* Locked-height grid keeps padding identical across all testimonials */}
              <div className="grid w-full place-items-center">
                {items.map((item) => (
                  <div
                    key={`sizer-${item.id}`}
                    aria-hidden="true"
                    className="invisible pointer-events-none select-none col-start-1 row-start-1 flex w-full flex-col items-center"
                  >
                    <div className="h-[3.75rem] w-[12rem] sm:h-[4.25rem] sm:w-[13.5rem]" />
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
                      <strong className="font-semibold">{item.name}</strong>{" "}
                      <span>{item.role}</span>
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
                      {/* BRAND MARK */}
                      <div className="relative h-[3.75rem] w-[12rem] sm:h-[4.25rem] sm:w-[13.5rem]">
                        <Image
                          src={current.brandLogoUrl}
                          alt={current.brandLogoAlt}
                          fill
                          sizes="216px"
                          className={`object-contain ${
                            current.brandLogoUrl === "/images/logo.png"
                              ? "brightness-[0.82] contrast-[1.15]"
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

                      {/* AUTHOR / ROLE */}
                      <p
                        className={`${inter.className} m-0 mt-5 text-center text-[0.875rem] leading-[1.375rem] text-[#1A1A1A] sm:text-[1rem] sm:leading-[1.5rem]`}
                        style={{
                          fontFeatureSettings: '"liga" off, "clig" off',
                        }}
                      >
                        <strong className="font-semibold text-[#1A1A1A]">
                          {current.name}
                        </strong>{" "}
                        <span className="font-normal text-[#4A4A4A]">
                          {current.role}
                        </span>
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* MINIMAL TESTIMONIAL INDICATORS */}
              {items.length > 1 ? (
                <div
                  role="tablist"
                  aria-label="Select testimonial"
                  className="mt-6 flex items-center justify-center gap-2"
                >
                  {items.map((item, idx) => {
                    const isSelected = idx === safeIndex;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={isSelected}
                        aria-label={item.name}
                        onClick={() => setActiveIndex(idx)}
                        className={`h-[3px] cursor-pointer rounded-full transition-all duration-300 ${
                          isSelected
                            ? "w-7 bg-[#8F6C1A]"
                            : "w-3 bg-[#1A1A1A]/15 hover:bg-[#1A1A1A]/35"
                        }`}
                      />
                    );
                  })}
                </div>
              ) : null}
            </div>
          </IntersectionReveal>

          {/* FIXED 5-LOGO STRIP BOUNDED BY TWO GRADIENT HAIRLINES */}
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
              role="region"
              aria-label="Selected industry partners"
              className="mx-auto grid min-h-[7.75rem] w-full grid-cols-2 items-center justify-items-center gap-x-8 gap-y-7 py-7 sm:grid-cols-3 lg:grid-cols-5 lg:gap-x-12"
            >
              {STATIC_TESTIMONIAL_LOGOS.map((logo, index) => (
                <div
                  key={logo.id}
                  className={`relative flex items-center justify-center px-2 transition-all duration-300 ${
                    index === 0
                      ? "opacity-100 grayscale-0"
                      : "opacity-80 grayscale hover:opacity-100 hover:grayscale-0"
                  }`}
                >
                  <img
                    src={logo.src}
                    alt={logo.alt}
                    width={logo.width}
                    height={logo.height}
                    loading="eager"
                    decoding="async"
                    className={`w-auto max-w-[8.5rem] object-contain ${logo.heightClass} ${
                      logo.darkOnLight ? "brightness-0" : ""
                    }`.trim()}
                  />
                </div>
              ))}
            </div>

            {/* BOTTOM HORIZONTAL FADING LINE WITH GOLD COLUMN ACCENT */}
            <div className="relative h-px w-full" aria-hidden="true">
              <div className="h-px w-full" style={FADING_DIVIDER_STYLE} />
              <div className="pointer-events-none absolute inset-x-0 top-0 hidden grid-cols-5 gap-x-12 lg:grid">
                <div className="flex justify-center">
                  <span
                    className="block h-[2px] w-4/5 -translate-y-[0.5px]"
                    style={{
                      background:
                        "linear-gradient(90deg, rgba(143, 108, 26, 0.00) 0%, #8F6C1A 25%, #C9A23F 50%, #8F6C1A 75%, rgba(143, 108, 26, 0.00) 100%)",
                    }}
                  />
                </div>
              </div>
            </div>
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
