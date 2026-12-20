"use client";

import { motion, useReducedMotion } from "framer-motion";
import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { LocalizedContent } from "@/components/localization/localized-content";
import Image from "next/image";
import { ContentMovement } from "./content-movement";
import { ContentShowcase } from "./content-showcase";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import type { CmsFeaturedInsight, CmsMarketingPage } from "@/types/cms";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";

type AcquisitionCard = {
  id: number;
  title: string;
  description: string;
  type: "film" | "music" | "ott" | "distribution";
};

const acquisitionCards: AcquisitionCard[] = [
  {
    id: 1,
    title: "Film Rights Acquisition",
    description:
      "Acquiring film rights to create distribution and monetisation opportunities across relevant platforms and markets.",
    type: "film",
  },
  {
    id: 2,
    title: "Music Rights Acquisition",
    description:
      "Acquiring songs, albums and music catalogues for digital, commercial and multi-platform distribution.",
    type: "music",
  },
  {
    id: 3,
    title: "OTT Rights",
    description:
      "Structuring content rights for premium OTT platforms and digital audiences.",
    type: "ott",
  },
  {
    id: 4,
    title: "Digital Distribution",
    description:
      "Expanding premium content across digital platforms, connected audiences and international markets.",
    type: "distribution",
  },
];

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

export default function ContentDistributionClient({
  newsArticles,
  cmsPage,
}: {
  newsArticles?: CmsFeaturedInsight[] | null;
  cmsPage?: CmsMarketingPage | null;
} = {}) {
  const sliderRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = Boolean(useReducedMotion());

  const [dragging, setDragging] = useState(false);
  const [paused, setPaused] = useState(false);
  const activePointer = useRef<number | null>(null);

  const dragData = useRef({
    startX: 0,
    scrollLeft: 0,
  });

  const scrollSlider = useCallback((direction: "left" | "right") => {
    const slider = sliderRef.current;

    if (!slider) return;

    const card = slider.querySelector<HTMLElement>("[data-card]");

    const amount = card
      ? card.offsetWidth + 24
      : Math.min(slider.clientWidth * 0.85, 524);

    const maxScroll = slider.scrollWidth - slider.clientWidth;
    const atEnd = slider.scrollLeft >= maxScroll - 2;
    const atStart = slider.scrollLeft <= 2;

    slider.scrollTo({
      left:
        direction === "right"
          ? atEnd
            ? 0
            : slider.scrollLeft + amount
          : atStart
            ? maxScroll
            : slider.scrollLeft - amount,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }, []);

  useEffect(() => {
    if (paused || dragging) return;

    const timer = window.setInterval(() => {
      if (
        document.hidden ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        return;
      }
      scrollSlider("right");
    }, 4000);

    return () => window.clearInterval(timer);
  }, [paused, dragging, scrollSlider]);

  const handlePointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;

    if (
      !slider ||
      !event.isPrimary ||
      event.button !== 0 ||
      event.pointerType === "touch"
    ) {
      return;
    }

    activePointer.current = event.pointerId;
    slider.scrollTo({ left: slider.scrollLeft, behavior: "instant" });

    dragData.current = {
      startX: event.clientX,
      scrollLeft: slider.scrollLeft,
    };

    setDragging(true);
    slider.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;

    if (!slider || activePointer.current !== event.pointerId) return;

    const distance = event.clientX - dragData.current.startX;

    slider.scrollLeft = dragData.current.scrollLeft - distance;
  };

  const stopDragging = (event?: ReactPointerEvent<HTMLDivElement>) => {
    activePointer.current = null;
    setDragging(false);

    const slider = sliderRef.current;

    if (slider && event && slider.hasPointerCapture(event.pointerId)) {
      slider.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <LocalizedContent>
      <main className="content-page">
        {/* =========================================================
            HERO SECTION
        ========================================================== */}
        <section className="hero-section">
          <div className="hero-copy">
            <div className="hero-content">
              <motion.p
                data-motion-managed
                className="eyebrow"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: HERO_EASE }}
              >
                CONTENT ACQUISITION &amp; DISTRIBUTION
              </motion.p>

              <TextReveal
                as="h1"
                className="hero-heading"
                text={"Turn valuable content\nrights into scalable\ndistribution\nopportunities."}
                effect="mask"
                split="words"
                delay={0.14}
              />

              <motion.div
                data-motion-managed
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.28, ease: HERO_EASE }}
              >
                <ScrollTextReveal>
                  <p className="hero-description">
                    We acquire, manage, and distribute films, music, and
                    premium content across OTT platforms, television, FAST
                    channels, and international markets. From strategic
                    content acquisition and rights management to
                    multi-platform distribution and audience expansion, we
                    help valuable content reach the right audiences, across
                    the right channels, in markets worldwide.
                  </p>
                </ScrollTextReveal>
              </motion.div>
            </div>

            <motion.a
              data-motion-managed
              href="#acquire"
              className="partner-link"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.54, delay: 0.38, ease: HERO_EASE }}
            >
              <span>Partner with Us</span>

              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M6.75 3.75L12 9L6.75 14.25"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </motion.a>
          </div>

          <motion.div
            data-motion-managed
            className="hero-image"
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0, y: 26, scale: 0.97 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.16, ease: HERO_EASE }}
          >
            <Image
              src="/images/content-acquisition-and-distribution/content-acquisition-and-distribution-gallery-1.png"
              alt="Content acquisition and distribution"
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              className="hero-image-file"
            />

            <div className="hero-image-gradient" />
          </motion.div>
        </section>

        {/* =========================================================
            ACQUISITION SECTION
        ========================================================== */}
        <section id="acquire" className="acquisition-section">
          <div
            className="acquisition-inner"
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget)) {
                setPaused(false);
              }
            }}
          >
            <div className="section-header">
              <div>
                <TextReveal
                  as="h2"
                  className="section-title"
                  text="What We Acquire & Distribute"
                  effect="mask"
                  split="words"
                />

                <ScrollTextReveal>
                  <p className="section-subtitle">
                    One Content Ecosystem. Multiple Routes to Market.
                  </p>
                </ScrollTextReveal>
              </div>

              <div className="slider-buttons">
                <button
                  type="button"
                  aria-label="Previous card"
                  onClick={() => scrollSlider("left")}
                  className="slider-button slider-button-light"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M11.25 3.75L6 9L11.25 14.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>

                <button
                  type="button"
                  aria-label="Next card"
                  onClick={() => scrollSlider("right")}
                  className="slider-button slider-button-gold"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    fill="none"
                  >
                    <path
                      d="M6.75 3.75L12 9L6.75 14.25"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>

            <div
              ref={sliderRef}
              className={`cards-slider ${dragging ? "dragging" : ""}`}
              data-lenis-prevent-horizontal
              onTouchStart={() => setPaused(true)}
              onTouchEnd={() => setPaused(false)}
              onTouchCancel={() => setPaused(false)}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
              onLostPointerCapture={stopDragging}
              tabIndex={0}
              role="region"
              aria-label="Acquisition cards"
              onKeyDown={(event) => {
                if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
                  event.preventDefault();
                  scrollSlider(event.key === "ArrowRight" ? "right" : "left");
                }
              }}
            >
              {acquisitionCards.map((card, index) => (
                <AcquisitionCard
                  key={card.id}
                  card={card}
                  index={index}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>
          </div>
        </section>

        <ContentMovement />
        <ContentShowcase />
        <NewsBlogsSection
          revealText
          eyebrow={cmsPage?.newsSection?.eyebrow}
          heading={cmsPage?.newsSection?.heading}
          cta={cmsPage?.newsSection?.cta}
          articles={newsArticles}
        />
        <PreFooterBanner type={4} />

        <style jsx>{`
          .content-page {
            width: 100%;
            overflow: hidden;
            background: #ffffff;
            font-family: "Plus Jakarta Sans", Arial, sans-serif;
          }

          /* =====================================================
             HERO
          ====================================================== */

          .hero-section {
            display: flex;
            height: 50.375rem;
            padding: 2rem 3.5rem 3.5rem 3.5rem;
            align-items: flex-start;
            gap: 3.5rem;
            align-self: stretch;
            background: #ffffff;
          }

          .hero-copy {
            width: calc(50% - 1.75rem);
            height: 100%;
            min-width: 0;

            display: flex;
            flex-direction: column;
            align-items: flex-start;
          }

          .hero-content {
            width: 100%;
          }

          .hero-content :global(.eyebrow) {
            margin: 0 0 1.25rem 0;

            color: var(--Light-Border-Text-Tertiary, #B8B8B8);

            font-feature-settings:
              'liga' off,
              'clig' off;

            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Tiny, 0.875rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Tiny, 1.25rem);

            text-transform: uppercase;
          }

          .hero-content :global(.hero-heading) {
            margin: 0;

            color: #000;

            font-feature-settings:
              'liga' off,
              'clig' off;

            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Display, 3.5rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Display, 4rem);
            letter-spacing: -0.0625rem;
          }

          .hero-content :global(.hero-description) {
            max-width: 43rem;

            margin: 1.5rem 0 0;

            color: var(--Light-Border-Text-Secondary, #969696);

            font-feature-settings:
              'liga' off,
              'clig' off;

            font-family: var(--Font-family-Body, "Plus Jakarta Sans");
            font-size: var(--Font-size-Heading-4, 1.25rem);
            font-style: normal;
            font-weight: 400;
            line-height: var(--Line-height-Heading-4, 1.75rem);
          }

          .hero-copy :global(.partner-link) {
            margin-top: 2.75rem;

            display: flex;
            padding: 0;
            justify-content: flex-start;
            align-items: center;
            gap: 0.25rem;

            border-radius: 0.25rem;

            color: var(--Text-Warning, #8f6c1a);
            text-decoration: none;
            text-align: center;

            font-feature-settings:
              "liga" off,
              "clig" off;

            font-family: Inter, Arial, sans-serif;
            font-size: 1rem;
            font-style: normal;
            font-weight: 600;
            line-height: 1.5rem;

            transition:
              gap 200ms ease,
              opacity 200ms ease;
          }

          .hero-copy :global(.partner-link:hover) {
            gap: 0.5rem;
            opacity: 0.8;
          }

          .hero-section :global(.hero-image) {
            position: relative;
            flex: 1 0 0;
            align-self: stretch;

            min-width: 0;
            overflow: hidden;

            border-radius: 1rem;
            background: #d3d3d3;
          }

          .hero-section :global(.hero-image-file) {
            object-fit: cover;
            object-position: center center;
            transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .hero-section :global(.hero-image:hover .hero-image-file) {
            transform: scale(1.03);
          }

          .hero-image-gradient {
            position: absolute;
            inset: 0;
            pointer-events: none;

            background: linear-gradient(
              180deg,
              rgba(255, 255, 255, 0) 24.08%,
              rgba(255, 255, 255, 0.08) 50%,
              rgba(124, 124, 204, 0.08) 100%
            );
          }

          /* =====================================================
             ACQUISITION SECTION
          ====================================================== */

          .acquisition-section {
            display: flex;
            padding: 6.25rem 3.5rem;
            flex-direction: column;
            align-items: center;
            gap: 6.25rem;
            align-self: stretch;

            background: #ffffff;
          }

          .acquisition-inner {
            width: 100%;
            min-width: 0;
          }

          .section-header {
            width: 100%;

            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 2rem;

            margin-bottom: 6.25rem;
          }

          .section-header :global(.section-title) {
            margin: 0;

            color: var(--Light-Border-Text-Primary, #1A1A1A);

            font-feature-settings:
              'liga' off,
              'clig' off;

            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Heading-1, 2.5rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Heading-1, 3rem);
            letter-spacing: -0.03125rem;
          }

          .section-header :global(.section-subtitle) {
            margin: 0.5rem 0 0;

            color: var(--Light-Border-Text-Secondary, #969696);

            font-feature-settings:
              "liga" off,
              "clig" off;

            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 1rem;
            font-style: normal;
            font-weight: 400;
            line-height: 1.5rem;
          }

          .slider-buttons {
            display: flex;
            align-items: center;
            gap: 0.75rem;

            flex-shrink: 0;
          }

          .slider-button {
            width: 3rem;
            height: 3rem;
            padding: 0;

            display: flex;
            align-items: center;
            justify-content: center;

            border: 0;
            border-radius: 0.5rem;

            cursor: pointer;

            transition:
              transform 160ms ease,
              opacity 160ms ease;
          }

          .slider-button:hover {
            transform: translateY(-1px);
          }

          .slider-button:active {
            transform: scale(0.96);
          }

          .slider-button-light {
            background: #f8f6f0;
            color: #8f6c1a;
          }

          .slider-button-gold {
            background: #8f6c1a;
            color: #ffffff;
          }

          /* =====================================================
             DRAGGABLE SLIDER
          ====================================================== */

          .cards-slider {
            display: flex;
            align-items: stretch;
            gap: 1.5rem;

            width: calc(100% + 3.5rem);

            overflow-x: auto;
            overflow-y: hidden;

            padding-right: 3.5rem;
            padding-bottom: 0.25rem;

            cursor: grab;

            scroll-snap-type: x proximity;
            scroll-behavior: smooth;

            scrollbar-width: none;

            user-select: none;
            touch-action: pan-x pan-y pinch-zoom;
            overscroll-behavior-x: contain;
          }

          .cards-slider::-webkit-scrollbar {
            display: none;
          }

          .cards-slider.dragging {
            cursor: grabbing;
            scroll-behavior: auto;
            scroll-snap-type: none;
          }

          /* =====================================================
             RESPONSIVE
          ====================================================== */

          @media (max-width: 1200px) {
            .hero-content :global(.hero-heading) {
              font-size: 3rem;
              line-height: 3.5rem;
            }

            .hero-content :global(.hero-description) {
              font-size: 1.125rem;
              line-height: 1.65rem;
            }
          }

          @media (max-width: 950px) {
            .hero-section {
              height: auto;
              min-height: 0;

              padding: 2rem 2rem 5rem;

              flex-direction: column;
              gap: 3rem;
            }

            .hero-copy {
              width: 100%;
            }

            .hero-content :global(.hero-description) {
              max-width: 45rem;
            }

            .hero-copy :global(.partner-link) {
              margin-top: 2.75rem;
            }

            .hero-section :global(.hero-image) {
              width: 100%;
              height: 35rem;
              flex: none;
            }

            .acquisition-section {
              padding: 5rem 2rem;
            }

            .section-header {
              margin-bottom: 4rem;
            }

            .cards-slider {
              width: calc(100% + 2rem);
              padding-right: 2rem;
            }
          }

          @media (max-width: 640px) {
            .hero-section {
              padding: 2rem 1.25rem 4rem;
              gap: 2rem;
            }

            .hero-content :global(.eyebrow) {
              margin-bottom: 1rem;
              font-size: 0.75rem;
            }

            .hero-content :global(.hero-heading) {
              font-size: 2.5rem;
              line-height: 2.9rem;
              letter-spacing: -0.04rem;
            }

            .hero-content :global(.hero-description) {
              margin-top: 1.5rem;
              font-size: 1rem;
              line-height: 1.5rem;
            }

            .hero-section :global(.hero-image) {
              height: 28rem;
              border-radius: 0.75rem;
            }

            .acquisition-section {
              padding: 4rem 1.25rem;
            }

            .section-header {
              align-items: flex-end;
              margin-bottom: 3rem;
            }

            .section-header :global(.section-title) {
              font-size: 2rem;
              line-height: 2.5rem;
            }

            .slider-button {
              width: 2.75rem;
              height: 2.75rem;
            }

            .cards-slider {
              width: calc(100% + 1.25rem);
              padding-right: 1.25rem;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .hero-section :global(.hero-image-file) {
              transition: none;
            }
          }
        `}</style>
      </main>
    </LocalizedContent>
  );
}

/* =========================================================
   CARD
========================================================== */

function AcquisitionCard({
  card,
  index,
  prefersReducedMotion,
}: {
  card: AcquisitionCard;
  index: number;
  prefersReducedMotion: boolean;
}) {
  return (
    <LocalizedContent>
      <motion.article
        data-card
        data-motion-managed
        className="acquisition-card"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.65,
          delay: index * 0.08,
          ease: HERO_EASE,
        }}
      >
        <div className="card-copy">
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </div>

        <div className="card-media">
          {card.type === "film" && <FilmArtwork />}

          {card.type === "music" && (
            <div className="music-image" role="img" aria-label="Music Rights Acquisition" />
          )}

          {card.type === "ott" && <OttTelevisionMockup />}

          {card.type === "distribution" && <TabletDistributionMockup />}
        </div>

        <style jsx>{`
          :global(.acquisition-card) {
            width: 31.25rem;
            height: 38.9375rem;

            flex: 0 0 31.25rem;

            display: flex;
            padding-top: 2rem;
            flex-direction: column;
            align-items: center;
            justify-content: space-between;
            gap: 1.5rem;

            overflow: hidden;

            border-radius: 2rem;
            background: #f8f8f8;

            scroll-snap-align: start;
            transition: transform 320ms cubic-bezier(0.22, 1, 0.36, 1), box-shadow 320ms ease;
          }

          :global(.acquisition-card:hover) {
            transform: translateY(-6px);
            box-shadow: 0 22px 44px rgba(0, 0, 0, 0.07);
          }

          .card-copy {
            display: flex;
            padding: 0 2rem;
            flex-direction: column;
            align-items: flex-start;
            gap: 1.5rem;
            align-self: stretch;

            flex-shrink: 0;
          }

          .card-copy h3 {
            margin: 0;

            color: #372b0d;

            font-feature-settings:
              "liga" off,
              "clig" off;

            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 2rem;
            font-style: normal;
            font-weight: 700;
            line-height: 2.5rem;
          }

          .card-copy p {
            margin: 0;

            color: var(
              --Light-Border-Text-Secondary,
              #969696
            );

            font-feature-settings:
              "liga" off,
              "clig" off;

            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 1rem;
            font-style: normal;
            font-weight: 400;
            line-height: 1.5rem;
          }

          .card-media {
            position: relative;

            width: 100%;
            height: 22.125rem;
            flex: 0 0 auto;

            overflow: hidden;
          }

          .music-image {
            width: 100%;
            height: 100%;
            background: url("/images/content-acquisition-and-distribution/content-acquisition-and-distribution-gallery-2.png") transparent
              50% 54.5% / 96% auto no-repeat;
            transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          :global(.acquisition-card:hover) .music-image {
            transform: scale(1.03);
          }

          @media (max-width: 640px) {
            .card-media {
              height: 19rem;
            }

            :global(.acquisition-card) {
              width: min(31.25rem, calc(100vw - 3rem));
              flex-basis: min(31.25rem, calc(100vw - 3rem));

              height: 35rem;

              gap: 2.5rem;

              border-radius: 1.5rem;
            }

            .card-copy {
              padding: 0 1.5rem;
              gap: 1rem;
            }

            .card-copy h3 {
              font-size: 1.6rem;
              line-height: 2rem;
            }

            .card-copy p {
              font-size: 0.9375rem;
              line-height: 1.4rem;
            }
          }
        `}</style>
      </motion.article>
    </LocalizedContent>
  );
}

/* =========================================================
   FILM PHONE ARTWORK
========================================================== */

function FilmArtwork() {
  return (
    <LocalizedContent>
      <div className="film-artwork">
        <div className="phone">
          {/* Content shown inside the phone */}
          <div className="phone-screen-content">
            <Image
              src="/images/abhijat-marathi/mobile/onphone-image.png"
              alt="Film content shown on mobile"
              width={1164}
              height={2531}
              draggable={false}
              sizes="300px"
            />
          </div>

          {/* Time image */}
          <div className="phone-time">
            <Image
              src="/images/abhijat-marathi/mobile/time.png"
              alt=""
              width={1802}
              height={3909}
              unoptimized
              draggable={false}
              sizes="(max-width: 640px) 258px, 306px"
            />
          </div>

          {/* Logo in top center */}
          <div className="phone-logo">
            <Image
              src="/images/abhijat-marathi/mobile/center-logo.png"
              alt=""
              fill
              draggable={false}
              sizes="40px"
            />
          </div>
        </div>

        <style jsx>{`
          .film-artwork {
            position: absolute;
            inset: 0;

            display: flex;
            justify-content: center;
            align-items: flex-start;

            overflow: hidden;
          }

          .phone {
            position: relative;

            width: 21rem;
            height: 31.5rem;
            max-width: calc(100% - 2rem);
            display: flex;
            padding-right: 0.03125rem;
            flex-direction: column;
            justify-content: flex-end;
            align-items: center;
            border-radius: 1.875rem;
            border: 15px solid #fff;
            overflow: hidden;
            background: linear-gradient(115deg, #30103f, #170720);
            flex-shrink: 0;
            transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          :global(.acquisition-card:hover) .phone {
            transform: translateY(-4px);
          }

          .phone-screen-content {
            position: absolute;

            z-index: 2;

            left: 0;
            right: 0;
            top: 4.25rem;
            bottom: 0;

            overflow: hidden;

            background: #000;
          }

          .phone-screen-content :global(img) {
            /* Crop the phone bezel and status bar embedded in this asset. */
            position: absolute;
            width: 121%;
            max-width: none;
            height: auto;
            left: 0;
            top: 0;
            transform: translate(-8.3%, -18%);
            pointer-events: none;
          }

          .phone-time {
            position: absolute;

            z-index: 4;

            top: 0.5rem;
            left: 0;
            width: 100%;
            height: 1.5rem;
            overflow: hidden;
          }

          .phone-time :global(img) {
            width: 100%;
            height: auto;
          }

          .phone-logo {
            position: absolute;

            z-index: 4;

            top: 2rem;
            left: 50%;

            width: 2rem;
            height: 2rem;

            transform: translateX(-50%);
          }

          .phone-logo :global(img) {
            object-fit: contain;
          }

          @media (max-width: 640px) {
            .phone {
              width: 18rem;
              height: 27rem;
            }
          }
        `}</style>
      </div>
    </LocalizedContent>
  );
}

/* =========================================================
   OTT TV & TABLET DISTRIBUTION MOCKUPS
========================================================== */

function OttTelevisionMockup() {
  return (
    <LocalizedContent>
      <div className="tv-mockup">
        <div className="tv-stage">
          <Image
            src="/images/abhijat-marathi/television/television-setup.png"
            alt="OTT content distribution"
            fill
            sizes="600px"
            className="tv-hardware"
          />

          <div className="tv-screen">
            <Image
              src="/images/abhijat-marathi/television/television-image.png"
              alt=""
              fill
              aria-hidden="true"
              sizes="400px"
              className="tv-screen-img"
            />
          </div>
        </div>

        <style jsx>{`
          .tv-mockup {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
          }

          .tv-stage {
            position: relative;
            width: 120%;
            aspect-ratio: 2832 / 1620;
            flex: 0 0 auto;
            transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          :global(.acquisition-card:hover) .tv-stage {
            transform: scale(1.03);
          }

          .tv-stage :global(.tv-hardware) {
            z-index: 1;
            object-fit: contain;
            pointer-events: none;
          }

          .tv-screen {
            position: absolute;
            z-index: 2;
            top: 12.5%;
            left: 17.15%;
            width: 65.1%;
            height: 52%;
            overflow: hidden;
            border-radius: 0.125rem;
            background: #000;
          }

          .tv-screen :global(.tv-screen-img) {
            object-fit: cover;
            object-position: center top;
            pointer-events: none;
          }
        `}</style>
      </div>
    </LocalizedContent>
  );
}

function TabletDistributionMockup() {
  return (
    <LocalizedContent>
      <div className="tablet-mockup">
        <div className="tablet-stage">
          <Image
            src="/images/abhijat-marathi/television/tablet.png"
            alt="Digital Distribution"
            fill
            sizes="460px"
            className="tablet-img"
          />
        </div>

        <style jsx>{`
          .tablet-mockup {
            position: absolute;
            inset: 0;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0.5rem 1.25rem;
            overflow: hidden;
          }

          .tablet-stage {
            position: relative;
            width: 100%;
            height: 100%;
            max-width: 28rem;
            transition: transform 500ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          :global(.acquisition-card:hover) .tablet-stage {
            transform: scale(1.03);
          }

          .tablet-stage :global(.tablet-img) {
            object-fit: contain;
            object-position: center center;
            pointer-events: none;
          }
        `}</style>
      </div>
    </LocalizedContent>
  );
}
