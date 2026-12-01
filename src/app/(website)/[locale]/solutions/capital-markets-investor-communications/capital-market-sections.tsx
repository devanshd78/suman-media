"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { LocalizedContent } from "@/components/localization/localized-content";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import styles from "./capital-market-sections.module.css";

const steps = [
  { title: "Understand", description: "Company, business, market and objectives", icon: "student" },
  { title: "Position", description: "Define the core investment story", icon: "treasure-chest" },
  { title: "Communicate", description: "Build the right content and communication assets", icon: "microphone-stage" },
  { title: "Engage", description: "Reach investors and relevant stakeholders", icon: "chats" },
  { title: "Maintain", description: "Support ongoing financial communication", icon: "thumbs-up" },
];

// Images and expansion weights from the monetization content gallery.
const cases = [
  { image: "/images/capital-market/american-stock-exchange.jpg", title: "How we helped Laminar IPO with 50X growth" },
  { image: "/images/monetization/platform-experience.jpg", title: "Platform Experience" },
  { image: "/images/monetization/digital-distribution.jpg", title: "Digital Distribution" },
  { image: "/images/monetization/audience-growth.jpg", title: "Audience Growth" },
];

export default function CapitalMarketSections() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const trackRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [hoveredCase, setHoveredCase] = useState<number | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    const stage = stageRef.current;
    if (!track || !stage) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const style = getComputedStyle(stage);
      if (style.position !== "sticky") return;
      const distance = track.offsetHeight - stage.offsetHeight;
      const offset = parseFloat(style.top) || 0;
      const travelled = offset - track.getBoundingClientRect().top;
      setProgress(distance > 0 ? Math.min(1, Math.max(0, travelled / distance)) : 0);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(track);
    observer.observe(stage);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  // Hold the first and last images briefly at either end of the pinned section.
  const scrollPosition =
    Math.min(1, Math.max(0, (progress - 0.08) / 0.84)) * (cases.length - 1);
  const effectivePosition = hoveredCase !== null ? hoveredCase : scrollPosition;

  return (
    <LocalizedContent>
      <>
        <section className={styles.process} aria-labelledby="capital-process-heading">
          <header className={styles.processIntro}>
            <p className={styles.eyebrow}>HOW IT GET STARTS</p>
            <TextReveal
              as="h2"
              id="capital-process-heading"
              text="From Company Story to Market Communication"
              effect="mask"
              split="words"
            />
            <ScrollTextReveal>
              <p className={styles.description}>
                The model may change, but the journey stays connected — from understanding
                the content and audience to launching, distributing and optimising the platform.
              </p>
            </ScrollTextReveal>
          </header>
          <div className={styles.steps}>
            {steps.map((step, index) => (
              <motion.article
                key={step.title}
                data-motion-managed
                className={styles.step}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                whileHover={prefersReducedMotion ? undefined : { y: -6 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Image
                  src={
                    step.icon === "microphone-stage"
                      ? "/images/monetization/icons/microphone-stage.svg"
                      : `/images/capital-market/icons/${step.icon}.svg`
                  }
                  alt=""
                  width={56}
                  height={56}
                />
                <div>
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section
          ref={trackRef}
          className={styles.caseTrack}
          aria-labelledby="capital-cases-heading"
        >
          <div ref={stageRef} className={styles.caseStage}>
            <header className={styles.caseIntro}>
              <p className={styles.eyebrow}>CASE STUDIES</p>
              <ScrollTextReveal>
                <h2 id="capital-cases-heading">
                  From Strategy to Market Impact.{" "}
                  <span>
                    how Suman brings together content, platforms, distribution and
                    communication to create meaningful outcomes for brands, audiences
                    and partners.
                  </span>
                </h2>
              </ScrollTextReveal>
            </header>
            <div
              className={styles.gallery}
              onMouseLeave={() => setHoveredCase(null)}
            >
              {cases.map((item, index) => {
                const strength = Math.max(0, 1 - Math.abs(effectivePosition - index));
                return (
                  <article
                    key={item.image}
                    className={styles.caseCard}
                    tabIndex={0}
                    style={{ flexGrow: 1 + strength * 15.08 }}
                    onMouseEnter={() => setHoveredCase(index)}
                    onFocus={() => setHoveredCase(index)}
                    onBlur={() => setHoveredCase(null)}
                    onClick={() => setHoveredCase(index)}
                  >
                    <div className={styles.imageFrame}>
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="(max-width: 767px) 100vw, 85vw"
                        className={styles.image}
                      />
                      <span
                        className={styles.shade}
                        style={{ opacity: 0.08 * (1 - strength) }}
                        aria-hidden="true"
                      />
                    </div>
                    <h3
                      className={styles.caption}
                      style={{
                        opacity: Math.min(1, Math.max(0, (strength - 0.25) / 0.75)),
                      }}
                    >
                      {item.title}
                    </h3>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </>
    </LocalizedContent>
  );
}
