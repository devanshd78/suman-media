"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "@/components/navigation/website-link";
import { LocalizedContent } from "@/components/localization/localized-content";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import CapitalMarketSections from "./capital-market-sections";
import type { CmsFeaturedInsight, CmsMarketingPage } from "@/types/cms";

type Campaign = {
  title: string;
  description: string;
  image: string;
};

const campaigns: Campaign[] = [
  {
    title: "SME IPO Marketing",
    description:
      "Communication and campaign support for companies preparing to access SME capital markets.",
    image: "/images/capital-market/small-enterprise-public-offering-marketing.png",
  },
  {
    title: "Mainboard IPO Campaigns",
    description:
      "Strategic communication and campaign support around mainboard IPO initiatives.",
    image: "/images/capital-market/mainboard-public-offering-campaigns.png",
  },
  {
    title: "Investor Relations",
    description:
      "Helping companies communicate business updates, milestones and key information to investors.",
    image: "/images/capital-market/investor-relations.png",
  },
  {
    title: "Shareholder Communications",
    description:
      "Clear and consistent communication designed for shareholders and other financial stakeholders.",
    image: "/images/capital-market/shareholder-communications.png",
  },
  {
    title: "Merchant Banker Support",
    description:
      "Communication and campaign support aligned with the requirements of capital-market advisors.",
    image: "/images/capital-market/merchant-banker-support.png",
  },
  {
    title: "Digital Roadshows",
    description:
      "Digital presentations and investor-facing experiences designed to communicate the company story.",
    image: "/images/capital-market/digital-roadshows.png",
  },
  {
    title: "Financial PR",
    description:
      "Strategic communication around financial milestones, corporate developments and market updates.",
    image: "/images/capital-market/financial-public-relations.png",
  },
  {
    title: "Listed Company Communication",
    description:
      "Ongoing communication support for listed companies across important corporate and financial developments.",
    image: "/images/capital-market/listed-company-communication.png",
  },
];

const HERO_EASE = [0.22, 1, 0.36, 1] as const;

function ArrowIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M7.5 5L12.5 10L7.5 15"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CapitalMarketsClient({
  newsArticles,
  cmsPage,
}: {
  newsArticles?: CmsFeaturedInsight[] | null;
  cmsPage?: CmsMarketingPage | null;
} = {}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % campaigns.length);
    }, 3600);
    return () => window.clearInterval(timer);
  }, [activeSlide, isPaused, prefersReducedMotion]);

  return (
    <LocalizedContent>
      <main className="capital-page">
        {/* =========================================================
            HERO
        ========================================================== */}
        <section className="capital-hero">
          <div className="hero-content">
            <div className="hero-copy">
              <motion.p
                data-motion-managed
                className="eyebrow"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05, ease: HERO_EASE }}
              >
                CAPITAL MARKETS &amp; INVESTOR COMMUNICATIONS
              </motion.p>

              <TextReveal
                as="h1"
                text={"Communicating Value.\nBuilding Market\nConfidence."}
                effect="mask"
                split="words"
                delay={0.12}
              />

              <motion.div
                data-motion-managed
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.62, delay: 0.28, ease: HERO_EASE }}
              >
                <ScrollTextReveal>
                  <p className="hero-description">
                    Strategic communication solutions for companies navigating IPOs,
                    investor engagement, shareholder communication and financial
                    visibility.
                  </p>
                </ScrollTextReveal>
              </motion.div>

              <motion.div
                data-motion-managed
                className="hero-cta-wrap"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.54, delay: 0.38, ease: HERO_EASE }}
              >
                <Link href="/contact" className="text-link">
                  <span>Partner with Us</span>
                  <ArrowIcon />
                </Link>
              </motion.div>
            </div>

            <motion.div
              data-motion-managed
              className="hero-image"
              initial={
                prefersReducedMotion
                  ? false
                  : { opacity: 0, y: 26, scale: 0.965 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.85, delay: 0.16, ease: HERO_EASE }}
            >
              <Image
                src="/images/capital-market/capital-market-gallery-1.jpg"
                alt="Capital markets and investor communications"
                fill
                priority
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </section>

        {/* =========================================================
            CAMPAIGNS — VERTICAL AUTO-SLIDESHOW & CLICKABLE NAV
        ========================================================== */}
        <section
          className="campaign-section"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocusCapture={() => setIsPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <div className="campaign-inner">
            <div className="campaign-intro">
              <TextReveal
                as="h2"
                text={"Launch & Communicate\nCampaigns Effortlessly."}
                effect="mask"
                split="words"
              />

              <ScrollTextReveal>
                <p>
                  From IPO campaigns to ongoing investor communication, we help
                  companies communicate their story clearly across key financial
                  stakeholders.
                </p>
              </ScrollTextReveal>
            </div>

            <div className="campaign-desktop">
              <nav className="campaign-nav" aria-label="Campaign services">
                <div className="nav-line" aria-hidden="true" />

                {campaigns.map((campaign, index) => {
                  const selected = activeSlide === index;

                  return (
                    <button
                      type="button"
                      key={campaign.title}
                      className={`nav-item ${selected ? "active" : ""}`}
                      onClick={() => setActiveSlide(index)}
                      aria-current={selected ? "true" : undefined}
                    >
                      <span className="nav-indicator" aria-hidden="true">
                        <span
                          className={`nav-dot ${selected ? "nav-dot-active" : ""}`}
                        />
                      </span>

                      <span>{campaign.title}</span>
                    </button>
                  );
                })}
              </nav>

              <div className="desktop-card-wrap">
                <div
                  className="campaign-viewport"
                  style={{
                    ["--active-slide" as string]: activeSlide,
                  }}
                >
                  <div className="campaign-track">
                    {campaigns.map((campaign, index) => (
                      <div
                        key={campaign.title}
                        className="campaign-track-item"
                        aria-hidden={index !== activeSlide}
                        inert={index !== activeSlide}
                      >
                        <CampaignCard campaign={campaign} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <CapitalMarketSections />
        <NewsBlogsSection
          revealText
          eyebrow={cmsPage?.newsSection?.eyebrow}
          heading={cmsPage?.newsSection?.heading}
          cta={cmsPage?.newsSection?.cta}
          articles={newsArticles}
        />
        <PreFooterBanner type={5} />

        <style jsx>{`
          :global(*) {
            box-sizing: border-box;
          }

          .capital-page {
            --capital-gutter: var(--site-gutter-x, 3.5rem);
            width: 100%;
            overflow: clip;
            background: #fff;
            color: #1a1a1a;
          }

          /* ========================================================
             HERO
          ======================================================== */

          .capital-hero {
            display: flex;
            min-height: 44rem;
            height: min(50.375rem, 92svh);
            padding: 2rem var(--capital-gutter) 3.5rem;
            align-items: stretch;
            background: #fff;
          }

          .hero-content {
            display: grid;
            grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
            gap: clamp(2rem, 3.9vw, 3.5rem);
            width: 100%;
            height: 100%;
          }

          .hero-copy {
            min-width: 0;
            display: flex;
            flex-direction: column;
            align-items: flex-start;
            justify-content: center;
          }

          .hero-copy :global(.eyebrow) {
            margin: 0 0 1rem;
            color: var(--Light-Border-Text-Tertiary, #b8b8b8);
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Tiny, 0.875rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Tiny, 1.25rem);
            text-transform: uppercase;
          }

          .hero-copy :global(h1) {
            margin: 0;
            max-width: 42rem;
            color: #000;
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: clamp(2.25rem, 3.9vw, 3.5rem);
            font-style: normal;
            font-weight: 600;
            line-height: 1.14;
            letter-spacing: -0.0625rem;
          }

          .hero-description {
            max-width: 42rem;
            margin: 2rem 0 0;
            color: var(--Light-Border-Text-Secondary, #969696);
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Body, "Plus Jakarta Sans");
            font-size: var(--Font-size-Heading-4, 1.25rem);
            font-style: normal;
            font-weight: 400;
            line-height: var(--Line-height-Heading-4, 1.75rem);
          }

          .hero-copy :global(.hero-cta-wrap) {
            margin-top: 2.75rem;
          }

          .hero-copy :global(.text-link) {
            display: inline-flex;
            padding: 0;
            justify-content: flex-start;
            align-items: center;
            gap: 0.25rem;
            border-radius: 0.25rem;
            color: var(--Text-Warning, #8f6c1a);
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Body, var(--font-inter, Inter, sans-serif));
            font-size: var(--Font-size-Small, 1rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Small, 1.5rem);
            text-decoration: none;
            transition: gap 180ms ease, opacity 180ms ease;
          }

          .hero-copy :global(.text-link:hover) {
            gap: 0.45rem;
            opacity: 0.85;
          }

          .hero-content :global(.hero-image) {
            position: relative;
            width: 100%;
            height: 100%;
            min-height: 22rem;
            overflow: hidden;
            border-radius: 1rem;
            background: #ececec;
          }

          .hero-content :global(.hero-image img) {
            object-fit: cover;
            object-position: center;
            transition: transform 700ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .hero-content :global(.hero-image:hover img) {
            transform: scale(1.03);
          }

          /* ========================================================
             CAMPAIGN SECTION
          ======================================================== */

          .campaign-section {
            padding: 6.25rem var(--capital-gutter);
            background: #fff;
          }

          .campaign-inner {
            width: 100%;
            max-width: none;
            margin: 0 auto;
          }

          .campaign-intro {
            display: grid;
            grid-template-columns: minmax(0, 33.25rem) minmax(20rem, 1fr);
            column-gap: clamp(2rem, 6.25vw, 6.25rem);
            align-items: flex-start;
            justify-content: space-between;
            margin-bottom: 5rem;
          }

          .campaign-intro :global(h2) {
            width: 33.25rem;
            max-width: 100%;
            margin: 0;
            color: var(--Light-Border-Text-Primary, #1a1a1a);
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Heading-1, 2.5rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Heading-1, 3rem);
            letter-spacing: -0.03125rem;
          }

          .campaign-intro p {
            justify-self: end;
            max-width: 43rem;
            margin: 0;
            padding-top: 0.5rem;
            color: var(--Light-Border-Text-Secondary, #969696);
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Body, "Plus Jakarta Sans");
            font-size: var(--Font-size-Small, 1rem);
            font-style: normal;
            font-weight: 400;
            line-height: var(--Line-height-Small, 1.5rem);
          }

          .campaign-desktop {
            display: grid;
            grid-template-columns: 18.5rem minmax(0, 1fr);
            gap: clamp(2rem, 5vw, 6rem);
            align-items: start;
            width: 100%;
          }

          /* LEFT NAV */

          .campaign-nav {
            position: relative;
            display: flex;
            min-width: 0;
            flex-direction: column;
            align-items: stretch;
            gap: 1.25rem;
          }

          .nav-line {
            position: absolute;
            top: -0.75rem;
            bottom: -0.75rem;
            left: 0.96875rem;
            width: 1.5px;
            background: linear-gradient(
              180deg,
              rgba(143, 108, 26, 0) 0%,
              #8f6c1a 16%,
              #8f6c1a 84%,
              rgba(143, 108, 26, 0) 100%
            );
            z-index: 0;
          }

          .nav-item {
            position: relative;
            z-index: 1;
            display: flex;
            min-height: 1.5rem;
            width: 100%;
            padding: 0;
            align-items: flex-start;
            gap: 1rem;
            border: 0;
            background: transparent;
            color: #1A1A1A;
            text-align: left;
            cursor: pointer;
            font-feature-settings:
              'liga' off,
              'clig' off;
            font-family: var(--Font-family-Body, "Plus Jakarta Sans");
            font-size: var(--Font-size-Small, 1rem);
            font-style: normal;
            font-weight: 400;
            line-height: var(--Line-height-Small, 1.5rem);
            opacity: 0.56;
            transition: opacity 220ms ease, font-weight 220ms ease;
          }

          .nav-item:hover {
            opacity: 0.85;
          }

          .nav-item.active {
            color: #1A1A1A;
            font-weight: 500;
            opacity: 1;
          }

          .nav-item > span:last-child {
            min-width: 0;
          }

          .nav-indicator {
            position: relative;
            display: flex;
            width: 2rem;
            height: 1.5rem;
            flex: 0 0 2rem;
            align-items: center;
            justify-content: center;
          }

          .nav-dot {
            display: block;
            width: 0.75rem;
            height: 0.75rem;
            border-radius: 999px;
            background: #8f6c1a;
            opacity: 0;
            transform: scale(0.4);
            transition:
              opacity 240ms ease,
              transform 320ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .nav-dot-active {
            opacity: 1;
            transform: scale(1);
          }

          /* RIGHT CARD — VERTICAL TOP-TO-BOTTOM AUTO-SLIDESHOW */

          .desktop-card-wrap {
            --campaign-card-h: 34.875rem;
            --campaign-card-gap: 1.5rem;
            min-width: 0;
          }

          .campaign-viewport {
            position: relative;
            width: 100%;
            height: var(--campaign-card-h);
            overflow: hidden;
            border-radius: 2rem;
            isolation: isolate;
          }

          .campaign-track {
            display: flex;
            flex-direction: column;
            gap: var(--campaign-card-gap);
            transform: translateY(
              calc(
                -1 * var(--active-slide, 0) *
                  (var(--campaign-card-h) + var(--campaign-card-gap))
              )
            );
            transition: transform 820ms cubic-bezier(0.22, 1, 0.36, 1);
            will-change: transform;
          }

          .campaign-track-item {
            width: 100%;
            height: var(--campaign-card-h);
            flex: 0 0 var(--campaign-card-h);
          }

          /* ========================================================
             RESPONSIVE
          ======================================================== */

          @media (max-width: 1024px) {
            .capital-hero {
              height: auto;
              min-height: 0;
              padding: 2rem var(--capital-gutter) 4rem;
            }

            .hero-content {
              grid-template-columns: 1fr;
              gap: 2.5rem;
            }

            .hero-content :global(.hero-image) {
              height: 28rem;
            }

            .campaign-section {
              padding: 5rem var(--capital-gutter);
            }

            .campaign-intro {
              grid-template-columns: 1fr;
              row-gap: 1.25rem;
              margin-bottom: 3.5rem;
            }

            .campaign-intro p {
              justify-self: start;
              padding-top: 0;
            }

            .campaign-desktop {
              grid-template-columns: 1fr;
              gap: 2.5rem;
            }

            .campaign-nav {
              flex-direction: row;
              flex-wrap: wrap;
              gap: 0.625rem 1.25rem;
            }

            .nav-line,
            .nav-indicator {
              display: none;
            }

            .nav-item {
              width: auto;
              padding: 0.5rem 0.875rem;
              border-radius: 999px;
              background: #f5f5f5;
              color: #555;
              opacity: 1;
            }

            .nav-item.active {
              background: #8f6c1a;
              color: #fff;
              font-weight: 500;
            }

            .desktop-card-wrap {
              --campaign-card-h: 31rem;
            }
          }

          @media (max-width: 640px) {
            .hero-copy :global(h1) {
              font-size: 2.25rem;
              line-height: 1.15;
              letter-spacing: -0.04rem;
            }

            .hero-description {
              margin-top: 1.25rem;
              font-size: 1rem;
              line-height: 1.5;
            }

            .hero-content :global(.hero-image) {
              height: 22rem;
              min-height: 0;
              border-radius: 0.75rem;
            }

            .campaign-section {
              padding: 4rem var(--capital-gutter);
            }

            .campaign-intro :global(h2) {
              font-size: 2rem;
              line-height: 2.5rem;
            }

            .desktop-card-wrap {
              --campaign-card-h: 27rem;
              --campaign-card-gap: 1rem;
            }

            .campaign-viewport {
              border-radius: 1.5rem;
            }
          }

          @media (prefers-reduced-motion: reduce) {
            .campaign-track,
            .nav-dot,
            .hero-content :global(.hero-image img) {
              transition: none;
            }
          }
        `}</style>
      </main>
    </LocalizedContent>
  );
}

/* =============================================================
   CAMPAIGN CARD
============================================================= */

function CampaignCard({ campaign }: { campaign: Campaign }) {
  return (
    <LocalizedContent>
      <article className="campaign-card">
        <div className="card-header">
          <div className="card-copy">
            <h3>{campaign.title}</h3>

            <p>{campaign.description}</p>
          </div>

          <Link href="/contact" className="contact-link">
            <span>Contact Us</span>
            <ArrowIcon />
          </Link>
        </div>

        <div className="campaign-image">
          <Image
            src={campaign.image}
            alt={campaign.title}
            fill
            sizes="(max-width: 1023px) 100vw, 65vw"
          />
        </div>

        <style jsx>{`
          .campaign-card {
            display: flex;
            width: 100%;
            height: 100%;
            padding: 2rem;
            flex-direction: column;
            align-items: center;
            gap: 2rem;
            overflow: hidden;
            border-radius: 2rem;
            background: #f5f5f5;
          }

          .card-header {
            display: flex;
            width: 100%;
            min-width: 0;
            justify-content: space-between;
            align-items: flex-start;
            gap: 2rem;
          }

          .card-copy {
            min-width: 0;
            flex: 1;
          }

          .card-copy h3 {
            margin: 0;
            color: #372b0d;
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Heading, "Plus Jakarta Sans");
            font-size: var(--Font-size-Heading-3, 1.5rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Heading-3, 2rem);
          }

          .card-copy p {
            display: -webkit-box;
            -webkit-box-orient: vertical;
            -webkit-line-clamp: 2;
            width: 100%;
            margin: 0.75rem 0 0;
            overflow: hidden;
            color: var(--Light-Border-Text-Secondary, #969696);
            font-feature-settings:
              "liga" off,
              "clig" off;
            text-overflow: ellipsis;
            font-family: var(--Font-family-Body, "Plus Jakarta Sans");
            font-size: var(--Font-size-Small, 1rem);
            font-style: normal;
            font-weight: 500;
            line-height: var(--Line-height-Small, 1.5rem);
          }

          .campaign-card :global(.contact-link) {
            display: inline-flex;
            flex: 0 0 auto;
            padding: 0.35rem 0;
            justify-content: center;
            align-items: center;
            gap: var(--Spacing-4, 0.25rem);
            border-radius: var(--Spacing-12, 0.75rem);
            color: #8f6c1a;
            text-align: center;
            font-feature-settings:
              "liga" off,
              "clig" off;
            font-family: var(--Font-family-Body, var(--font-inter, Inter, sans-serif));
            font-size: var(--Font-size-Small, 1rem);
            font-style: normal;
            font-weight: 600;
            line-height: var(--Line-height-Small, 1.5rem);
            text-decoration: none;
            white-space: nowrap;
            transition: opacity 180ms ease;
          }

          .campaign-card :global(.contact-link:hover) {
            opacity: 0.8;
          }

          .campaign-image {
            position: relative;
            width: 100%;
            min-height: 0;
            flex: 1;
            align-self: stretch;
            overflow: hidden;
            border-radius: 0.75rem;
            background: #e9e9e9;
          }

          .campaign-image :global(img) {
            object-fit: cover;
            object-position: center;
            transition: transform 550ms cubic-bezier(0.22, 1, 0.36, 1);
          }

          .campaign-card:hover .campaign-image :global(img) {
            transform: scale(1.02);
          }

          @media (max-width: 640px) {
            .campaign-card {
              padding: 1.25rem;
              gap: 1.25rem;
              border-radius: 1.5rem;
            }

            .card-header {
              flex-direction: column;
              gap: 0.75rem;
            }

            .card-copy h3 {
              font-size: 1.25rem;
              line-height: 1.75rem;
            }

            .card-copy p {
              margin-top: 0.375rem;
              font-size: 0.875rem;
              line-height: 1.35rem;
            }
          }
        `}</style>
      </article>
    </LocalizedContent>
  );
}
