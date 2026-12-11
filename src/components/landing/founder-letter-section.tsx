
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { TextReveal } from "@/components/motion/text-reveal";
import Image from "@/components/ui/image";
import { plusJakartaSans as exo2, plusJakartaSans as inter } from "@/lib/fonts";

import type { CmsFounderLetter } from "@/types/cms";

export function FounderLetterSection({ content }: { content?: CmsFounderLetter | null }) {
  if (!content?.body?.trim()) return null;

  const paragraphs = content.body
    .split(/\n\s*\n/)
    .map((item) => item.trim())
    .filter(Boolean);

  const eyebrow = content.eyebrow?.trim() || "A Letter";
  const heading = content.heading?.trim() || "from the founder";
  const founderName = content.founderName?.trim() || "Kedar Joshi";
  const founderRole = content.founderRole?.trim() || "Founder and CEO";

  return <LocalizedContent>{(
    <section
      id="founder-letter"
      aria-labelledby="founder-letter-heading"
      className="landing-section-transition site-gutter relative mx-auto flex min-h-[42rem] w-full max-w-full items-center justify-center overflow-hidden bg-[#151515] py-10 sm:min-h-[46rem] sm:py-12 lg:min-h-[52rem] lg:py-14"
    >
      {content.imageUrl ? (
        <>
          <div
            data-landing-parallax-layer="media"
            className="absolute inset-0"
          >
            <Image
              src={content.imageUrl}
              alt={content.imageAlt?.trim() || ""}
              fill
              sizes="100vw"
              className="object-cover object-center grayscale"
            />
          </div>
          <div aria-hidden="true" className="absolute inset-0 bg-black/18" />
        </>
      ) : null}

      <article className="relative z-10 w-full max-w-[42rem] bg-[#fbfbfb] px-6 py-8 shadow-[0_1.5rem_5rem_rgba(0,0,0,0.28)] sm:px-9 sm:py-10 lg:px-[2.75rem] lg:py-[2.85rem]">
        <h2
          id="founder-letter-heading"
          className={`landing-title ${exo2.className} text-[2.15rem] font-semibold leading-[2.5rem] tracking-[-0.045rem] text-[#121b3d] sm:text-[2.55rem] sm:leading-[3rem]`}
          style={{ fontFeatureSettings: '"liga" off, "clig" off' }}
        >
          <span className="block">
            {typeof eyebrow === "string" ? (
              <TextReveal as="span" text={eyebrow} effect="mask" split="words" />
            ) : (
              eyebrow
            )}
          </span>
          <span className="mt-1 block">
            {typeof heading === "string" ? (
              <TextReveal as="span" text={heading} effect="mask" split="words" delay={0.12} />
            ) : (
              heading
            )}
          </span>
        </h2>

        <div className={`${inter.className} mt-4 space-y-4 text-[1rem] leading-[1.625rem] text-[rgba(0,9,51,0.63)] sm:text-[1.0625rem] sm:leading-[1.75rem]`}>
          {paragraphs.map((paragraph, index) => (
            <p key={`${paragraph.slice(0, 28)}-${index}`}>{paragraph}</p>
          ))}
        </div>

        <div className="mt-5 flex flex-col items-end">
          {content.signatureUrl ? (
            <div className="relative h-[2.7rem] w-[8.5rem]">
              <Image
                src={content.signatureUrl}
                alt={content.signatureAlt?.trim() || `${founderName} signature`}
                fill
                sizes="136px"
                className="object-contain object-right-center"
              />
            </div>
          ) : (
            <p className="font-serif text-lg italic leading-none text-[#5865d8]">
              {founderName}
            </p>
          )}

          <p className={`${inter.className} mt-2 text-right text-[0.875rem] font-semibold leading-[1.375rem] text-[rgba(0,9,51,0.60)] sm:text-[0.875rem] sm:leading-[1.375rem]`}>
            {founderRole}- <span className="font-normal">{founderName}</span>
          </p>
        </div>
      </article>
    </section>
  )}</LocalizedContent>;
}
