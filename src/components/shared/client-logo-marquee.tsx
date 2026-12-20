"use client";

import { LocalizedContent } from "@/components/localization/localized-content";
import styles from "./client-logo-marquee.module.css";

type ClientLogo = {
  id: string;
  alt: string;
  src: string;
  lightSrc?: string;
  width: number;
  height: number;
  displayHeightRem: number;
  invertOnLight?: boolean;
};

const CLIENT_LOGOS: readonly ClientLogo[] = [
  {
    id: "house-of-maharashtra",
    alt: "House of Maharashtra",
    src: "/images/landing/partners/client-house-of-maharashtra.svg",
    width: 162,
    height: 96,
    displayHeightRem: 3,
  },
  {
    id: "festival-de-cannes",
    alt: "Festival de Cannes",
    src: "/images/landing/partners/client-festival-de-cannes.svg",
    width: 176,
    height: 88,
    displayHeightRem: 2.75,
    invertOnLight: true,
  },
  {
    id: "absolut",
    alt: "Absolut",
    src: "/images/landing/partners/client-absolut.svg",
    width: 226,
    height: 96,
    displayHeightRem: 3,
  },
  {
    id: "government-of-maharashtra",
    alt: "Government of Maharashtra",
    src: "/images/landing/partners/client-maharashtra-seal.svg",
    width: 97,
    height: 96,
    displayHeightRem: 3,
  },
  {
    id: "zee-marathi",
    alt: "Zee Marathi",
    src: "/images/landing/partners/client-zee-marathi.svg",
    width: 156,
    height: 96,
    displayHeightRem: 3,
  },
  {
    id: "amatya-investments",
    alt: "Amatya Investments",
    src: "/images/landing/partners/client-amatya-investments-dark.svg",
    lightSrc: "/images/landing/partners/client-amatya-investments-light.svg",
    width: 62,
    height: 87,
    displayHeightRem: 2.85,
  },
  {
    id: "bodhi-tree",
    alt: "Bodhi Tree",
    src: "/images/landing/partners/client-bodhi-tree.svg",
    width: 143,
    height: 48,
    displayHeightRem: 2.15,
  },
];

function LogoGroup({
  theme,
  decorative,
}: {
  theme: "dark" | "light";
  decorative: boolean;
}) {
  return (
    <div
      className={`${styles.group} ${decorative ? styles.groupDuplicate : ""}`}
      aria-hidden={decorative ? true : undefined}
    >
      {CLIENT_LOGOS.map((logo) => {
        const src = theme === "light" && logo.lightSrc ? logo.lightSrc : logo.src;
        const shouldInvert = theme === "light" && logo.invertOnLight;
        return (
          <div key={logo.id} className={styles.item}>
            {/* Native img preserves intrinsic vector aspect ratios without layout shift. */}
            <img
              src={src}
              alt={decorative ? "" : logo.alt}
              width={logo.width}
              height={logo.height}
              decoding="async"
              loading="eager"
              className={`${styles.logo} ${shouldInvert ? styles.invertOnLight : ""}`}
              style={{ height: `${logo.displayHeightRem}rem`, width: "auto" }}
            />
          </div>
        );
      })}
    </div>
  );
}

export function ClientLogoMarquee({
  theme = "dark",
  ariaLabel = "Selected industry partners",
  className = "",
}: {
  theme?: "dark" | "light";
  ariaLabel?: string;
  className?: string;
}) {
  const themeClass = theme === "light" ? styles.marqueeLight : styles.marqueeDark;

  return (
    <LocalizedContent>
      <div
        role="region"
        aria-label={ariaLabel}
        className={`${styles.marquee} ${themeClass} ${className}`.trim()}
      >
        <div className={styles.track}>
          <div className={styles.half}>
            <LogoGroup theme={theme} decorative={false} />
            <LogoGroup theme={theme} decorative />
          </div>
          <div className={styles.half} aria-hidden="true">
            <LogoGroup theme={theme} decorative />
            <LogoGroup theme={theme} decorative />
          </div>
        </div>
      </div>
    </LocalizedContent>
  );
}
