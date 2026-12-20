"use client";

import { LocalizedContent } from "@/components/localization/localized-content";
import { TextReveal } from "@/components/motion/text-reveal";
import Image from "@/components/ui/image";
import {
  plusJakartaSans as exo2,
  plusJakartaSans as inter,
} from "@/lib/fonts";

import type {
  CmsMediaCoverageItem,
  CmsMediaCoverageSection,
} from "@/types/cms";

function desktopPlacement(index: number, total: number) {
  if (total >= 10 && index === 5) return "lg:col-start-2";
  if (total >= 10 && index === 9) return "lg:col-start-3";
  return "";
}

export function MediaCoverageSection({
  content,
  compact = false,
}: {
  content?: CmsMediaCoverageSection | null;
  compact?: boolean;
}) {
  const eyebrow = content?.eyebrow?.trim() || "MEDIA COVERAGE";
  const heading = content?.heading?.trim() || "Featured Media";

  const items: CmsMediaCoverageItem[] =
    content?.items
      ?.filter((item) => Boolean(item?.title?.trim()))
      ?.slice(0, 12) ?? [];

  if (!items.length) return null;

  return <LocalizedContent>{(
    <section
      id="media-coverage"
      aria-labelledby="media-coverage-heading"
      className={`
        landing-section-transition
        mx-auto
        w-full
        max-w-full
        bg-white
        site-gutter
        ${compact ? "py-12 sm:py-14 lg:py-16" : "py-16 sm:py-20 lg:pb-[7rem] lg:pt-[6.25rem]"}
      `}
    >
      {/* Heading */}
      <div className="text-center">
        <p
          className={`
            ${inter.className}
            text-[0.875rem]
            font-semibold
            leading-[1.25rem]
            text-[#B8B8B8]
          `}
          style={{
            fontFeatureSettings: '"liga" off, "clig" off',
          }}
        >
          {typeof eyebrow === "string" ? (
            <TextReveal as="span" text={eyebrow} effect="fade" split="words" />
          ) : (
            eyebrow
          )}
        </p>

        <h2
          id="media-coverage-heading"
          className={`landing-title
            ${exo2.className}
            mt-2.5
            text-center
            text-[2rem]
            font-semibold
            leading-[2.5rem]
            tracking-[-0.03125rem]
            text-black
            sm:text-[2.25rem]
            sm:leading-[2.75rem]
            lg:text-[2.5rem]
            lg:leading-[3rem]
          `}
          style={{
            fontFeatureSettings: '"liga" off, "clig" off',
          }}
        >
          {typeof heading === "string" ? (
            <TextReveal as="span" text={heading} effect="mask" split="words" delay={0.08} />
          ) : (
            heading
          )}
        </h2>
      </div>

      {/* Media logos */}
      <div
        data-landing-parallax-layer="reverse"
        className="
          mx-auto
          mt-14
          grid
          max-w-[68rem]
          grid-cols-2
          items-center
          justify-items-center
          gap-x-4
          gap-y-8

          sm:mt-16
          sm:grid-cols-3
          sm:gap-x-12
          sm:gap-y-12

          lg:mt-[5rem]
          lg:grid-cols-10
          lg:gap-x-8
          lg:gap-y-12
        "
      >
        {items.map((item, index) => {
          const logo = (
            <div
              className="
                relative
                flex
                h-[3.25rem]
                w-full
                max-w-[10rem]
                aspect-[28/9]
                sm:h-[3.75rem]
                sm:max-w-[11.5rem]
                lg:h-[4.5rem]
                lg:w-[14rem]
                lg:max-w-none
                items-center
                justify-center
                opacity-[0.82]
                grayscale
                transition-[opacity,filter]
                duration-300
                group-hover:opacity-100
                group-hover:grayscale-0
              "
            >
              {item.imageUrl ? (
                <div className="relative h-full w-full">
                  <Image
                    src={item.imageUrl}
                    alt={item.imageAlt?.trim() || `${item.title} logo`}
                    fill
                    sizes="(max-width: 639px) 160px, (max-width: 1023px) 184px, 224px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <span
                  className={`${inter.className} text-center text-[0.875rem] font-semibold leading-5 tracking-[-0.02em] text-[#1A1A1A] sm:text-base lg:text-[1.125rem]`}
                  style={{ fontFeatureSettings: '"liga" off, "clig" off' }}
                >
                  {item.title}
                </span>
              )}
            </div>
          );

          const wrapperClass = `
            group
            flex
            items-center
            justify-center
            lg:col-span-2
            ${desktopPlacement(index, items.length)}
          `;

          return item.href ? (
            <a
              key={item._key ?? `${item.title}-${index}`}
              href={item.href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Read ${item.title}`}
              className={`
                ${wrapperClass}
                focus-visible:outline
                focus-visible:outline-2
                focus-visible:outline-offset-4
                focus-visible:outline-black
              `}
            >
              {logo}
            </a>
          ) : (
            <div
              key={item._key ?? `${item.title}-${index}`}
              className={wrapperClass}
            >
              {logo}
            </div>
          );
        })}
      </div>
    </section>
  )}</LocalizedContent>;
}