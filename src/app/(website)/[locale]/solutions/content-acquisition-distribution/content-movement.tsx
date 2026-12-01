"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { LocalizedContent } from "@/components/localization/localized-content";
import { TextReveal } from "@/components/motion/text-reveal";

const steps = [
  { title: "Acquire", description: "Rights & Content", tilt: 5.509 },
  { title: "Curate", description: "Catalogue & Programming", tilt: -3.784 },
  { title: "Distribute", description: "OTT • Satellite • FAST • Digital", tilt: -5.27 },
  { title: "Reach", description: "Indian & International Audiences", tilt: 7.404 },
] as const;

export function ContentMovement() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [activeStep, setActiveStep] = useState<number>(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    const timer = window.setInterval(() => {
      setActiveStep((prev) => (prev + 1) % steps.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [paused, prefersReducedMotion]);

  return (
    <LocalizedContent>
      <section
        className="movement-section"
        aria-labelledby="movement-heading"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <TextReveal
          as="h2"
          id="movement-heading"
          className="movement-heading"
          text="How Content Moves"
          effect="mask"
          split="words"
        />

        <ol className="movement-grid">
          {steps.map((step, index) => {
            const isActive = activeStep === index;
            return (
              <motion.li
                key={step.title}
                data-motion-managed
                data-active={isActive ? "true" : "false"}
                className="movement-card"
                tabIndex={0}
                onMouseEnter={() => setActiveStep(index)}
                onFocus={() => {
                  setPaused(true);
                  setActiveStep(index);
                }}
                onBlur={() => setPaused(false)}
                onClick={() => setActiveStep(index)}
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, y: 36, rotate: step.tilt }
                }
                whileInView={
                  prefersReducedMotion
                    ? undefined
                    : {
                        opacity: 1,
                        y: isActive ? -6 : 0,
                        rotate: isActive ? 0 : step.tilt,
                        scale: isActive ? 1.02 : 1,
                      }
                }
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -10, rotate: 0, scale: 1.03 }
                }
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: isActive ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <span className="step-number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <svg
                  className="step-arrow"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M5 12H19M12 5L19 12L12 19"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <div className="step-copy">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.li>
            );
          })}
        </ol>

        <style jsx>{`
          .movement-section {
            display: flex;
            width: 100%;
            margin: 0 auto;
            padding: 6.25rem 3.5rem;
            flex-direction: column;
            align-items: center;
            gap: 3.5rem;
            background: #fff;
            font-feature-settings: "liga" off, "clig" off;
          }
          :global(.movement-heading) {
            margin: 0;
            color: #1a1a1a;
            text-align: center;
            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 2.5rem;
            font-weight: 600;
            line-height: 3rem;
            letter-spacing: -0.03125rem;
          }
          .movement-grid {
            display: grid;
            grid-template-columns: repeat(4, minmax(0, 1fr));
            gap: 2rem;
            width: 100%;
            margin: 0;
            padding: 0;
            list-style: none;
          }
          :global(.movement-card) {
            position: relative;
            display: flex;
            height: 17.3125rem;
            padding: 1.25rem 1.25rem 0.75rem;
            flex-direction: column;
            align-items: flex-start;
            gap: 4rem;
            border-radius: 1.25rem;
            border-bottom: 1px solid #e6e6e6;
            color: #000;
            cursor: pointer;
            outline: none;
            transition: box-shadow 260ms ease;
          }
          :global(.movement-card:nth-child(1)) {
            background: #f5ebf4;
          }
          :global(.movement-card:nth-child(2)) {
            background: #ebf5f0;
          }
          :global(.movement-card:nth-child(3)) {
            background: #f5f1eb;
          }
          :global(.movement-card:nth-child(4)) {
            background: #d9e5f6;
          }
          :global(.movement-card[data-active="true"]),
          :global(.movement-card:hover) {
            box-shadow: 0 18px 36px rgba(0, 0, 0, 0.08);
          }
          :global(.movement-card:focus-visible) {
            outline: 2px solid #8f6c1a;
            outline-offset: 4px;
          }
          .step-number {
            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 3.5rem;
            font-weight: 600;
            line-height: 4rem;
            letter-spacing: -0.0625rem;
          }
          .step-copy {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
          }
          h3 {
            margin: 0;
            font-family: Inter, Arial, sans-serif;
            font-size: 1.25rem;
            font-weight: 600;
            line-height: 1.75rem;
            text-transform: uppercase;
          }
          p {
            margin: 0;
            color: #969696;
            font-family: "Plus Jakarta Sans", sans-serif;
            font-size: 1rem;
            font-weight: 400;
            line-height: 1.5rem;
          }
          .step-arrow {
            position: absolute;
            top: 1.5rem;
            right: 1.25rem;
            opacity: 0;
            transform: rotate(0deg);
            transition: opacity 220ms ease, transform 260ms ease;
          }
          :global(.movement-card[data-active="true"]) .step-arrow,
          :global(.movement-card:hover) .step-arrow {
            opacity: 1;
            transform: rotate(-45deg);
          }
          @media (max-width: 1100px) {
            .movement-grid {
              grid-template-columns: repeat(2, minmax(0, 1fr));
              gap: 3rem 2rem;
            }
          }
          @media (max-width: 640px) {
            .movement-section {
              padding: 4rem 2rem;
            }
            :global(.movement-heading) {
              font-size: 2rem;
              line-height: 2.5rem;
            }
            .movement-grid {
              grid-template-columns: minmax(0, 1fr);
              max-width: 24rem;
            }
          }
          @media (prefers-reduced-motion: reduce) {
            :global(.movement-card:nth-child(1)) { transform: rotate(5.509deg); }
            :global(.movement-card:nth-child(2)) { transform: rotate(-3.784deg); }
            :global(.movement-card:nth-child(3)) { transform: rotate(-5.27deg); }
            :global(.movement-card:nth-child(4)) { transform: rotate(7.404deg); }
            :global(.movement-card), .step-arrow { transition: none; }
          }
        `}</style>
      </section>
    </LocalizedContent>
  );
}
