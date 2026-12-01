"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { LocalizedContent } from "@/components/localization/localized-content";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";

const categories = [
  {
    label: "Films",
    image: "/images/abhijat-marathi/abhijat-marathi-gallery-2.png",
    position: "center 28%",
  },
  {
    label: "Music",
    image: "/images/abhijat-marathi/music-showcase-hero.png",
    position: "center",
  },
  {
    label: "Originals",
    image: "/images/abhijat-marathi/zingaat.png",
    position: "center",
  },
] as const;

export function ContentShowcase() {
  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <LocalizedContent>
      <section className="content-showcase" aria-labelledby="showcase-heading">
        <ScrollTextReveal>
          <h2 id="showcase-heading">
            We create pathways for regional stories,{" "}
            <span>
              films and music to reach audiences beyond their original market —
              connecting content with platforms, partners and opportunities
              across India and international markets.
            </span>
          </h2>
        </ScrollTextReveal>
        <div className="showcase-grid">
          {categories.map((category, index) => (
            <motion.figure
              key={category.label}
              data-motion-managed
              className="showcase-figure"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: index * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <div className="showcase-image">
                <Image
                  src={category.image}
                  alt={`${category.label} content`}
                  fill
                  sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 950px) 30vw, 33vw"
                  className="showcase-photo"
                  style={{ objectFit: "cover", objectPosition: category.position }}
                />
              </div>
              <figcaption>{category.label}</figcaption>
            </motion.figure>
          ))}
        </div>
        <style jsx>{`
          .content-showcase {
            display: flex;
            width: 100%;
            padding: 6.25rem 3.5rem;
            flex-direction: column;
            align-items: center;
            gap: 6.25rem;
            background: #000;
            color: #fff;
            font-family: "Plus Jakarta Sans", sans-serif;
            font-feature-settings: "liga" off, "clig" off;
          }
          h2 {
            width: 100%;
            margin: 0;
            font-size: 2.5rem;
            font-weight: 600;
            line-height: 3rem;
            letter-spacing: -0.03125rem;
          }
          h2 span {
            color: #969696;
          }
          .showcase-grid {
            display: flex;
            align-items: stretch;
            gap: 1.5625rem;
            width: 100%;
          }
          :global(.showcase-figure) {
            display: flex;
            flex: 1 0 0;
            min-width: 0;
            margin: 0;
            flex-direction: column;
            gap: 1.25rem;
          }
          .showcase-image {
            position: relative;
            width: 100%;
            aspect-ratio: 410 / 324;
            overflow: hidden;
            border-radius: 0.5rem;
            background: #141414;
          }
          .showcase-image :global(.showcase-photo) {
            transition: transform 600ms cubic-bezier(0.22, 1, 0.36, 1);
          }
          :global(.showcase-figure:hover) .showcase-image :global(.showcase-photo) {
            transform: scale(1.04);
          }
          figcaption {
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 1.75rem;
            transition: color 220ms ease;
          }
          :global(.showcase-figure:hover) figcaption {
            color: #edd69f;
          }
          @media (max-width: 950px) {
            .content-showcase {
              padding: 5rem 2rem;
              gap: 4rem;
            }
          }
          @media (max-width: 640px) {
            .content-showcase {
              padding: 4rem 1.25rem;
              gap: 3rem;
            }
            h2 {
              font-size: 2rem;
              line-height: 2.5rem;
            }
            .showcase-grid {
              flex-direction: column;
              gap: 2rem;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            .showcase-image :global(.showcase-photo),
            figcaption {
              transition: none;
              transform: none;
            }
          }
        `}</style>
      </section>
    </LocalizedContent>
  );
}
