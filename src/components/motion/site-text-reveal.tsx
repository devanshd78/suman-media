"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

const TEXT_SELECTOR = "h1,h2,h3,h4,h5,h6,p,blockquote,figcaption,dt,dd,[data-section-reveal]";
const MANAGED_SELECTOR =
  "[data-motion-managed],[data-text-reveal],[data-landing-text-reveal-skip],header,nav,[role=dialog],[role=menu],[aria-hidden=true],[inert]";

/** The global entrance text reveal system, shared by static and dynamic website content.
 * Text is never mutated; React, Marathi shaping and custom motion retain ownership. */
export function SiteTextReveal() {
  const pathname = usePathname();
  useEffect(() => {
    const containers = Array.from(
      document.querySelectorAll<HTMLElement>("[data-website-content], footer"),
    );
    if (containers.length === 0 || !("IntersectionObserver" in window)) return;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;

    const prepared = new Set<HTMLElement>();
    let frame = 0;
    let scrollFrame = 0;
    const entranceFrames = new Set<number>();

    const reveal = (element: HTMLElement) => {
      element.dataset.landingTextVisible = "true";
      observer.unobserve(element);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // A fast jump past an element also reveals it, so reverse scrolling is safe.
          if (entry.isIntersecting || entry.boundingClientRect.bottom < 0) {
            reveal(entry.target as HTMLElement);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -3% 0px" },
    );

    const prepare = () => {
      frame = 0;
      const sections = new Map<Element, number>();
      const additions = containers
        .flatMap((container) =>
          Array.from(container.querySelectorAll<HTMLElement>(TEXT_SELECTOR)).map(
            (element) => ({ container, element }),
          ),
        )
        .filter(
          ({ element }) =>
            !prepared.has(element) &&
            !element.closest(MANAGED_SELECTOR) &&
            (element.hasAttribute("data-section-reveal") ||
              !element.querySelector("[data-motion-managed],[data-text-reveal]")) &&
            (element.hasAttribute("data-section-reveal") ||
              Boolean(element.textContent?.trim())),
        )
        .map(({ container, element }) => {
          const section =
            element.closest("section, [data-section-reveal], main > div, footer") ??
            container;
          const index = sections.get(section) ?? 0;
          sections.set(section, index + 1);
          return {
            element,
            delay: Math.min(index, 6) * 65,
            top: element.getBoundingClientRect().top,
            bottom: element.getBoundingClientRect().bottom,
          };
        });

      for (const { element, delay, top, bottom } of additions) {
        prepared.add(element);
        element.classList.add("landing-text-reveal");
        element.style.setProperty("--landing-text-delay", `${delay}ms`);
        if (bottom < 0 || top < innerHeight * 0.96) {
          // Allow the initial hidden style to paint before the entrance starts.
          const firstFrame = requestAnimationFrame(() => {
            entranceFrames.delete(firstFrame);
            const secondFrame = requestAnimationFrame(() => {
              entranceFrames.delete(secondFrame);
              reveal(element);
            });
            entranceFrames.add(secondFrame);
          });
          entranceFrames.add(firstFrame);
        } else {
          observer.observe(element);
        }
      }
    };

    const sweepVisible = () => {
      scrollFrame = 0;
      const cutoff = innerHeight * 0.97;
      for (const element of prepared) {
        if (element.dataset.landingTextVisible === "true") continue;
        const rect = element.getBoundingClientRect();
        if (rect.height === 0 && rect.width === 0) continue;
        if (rect.bottom < 0 || rect.top < cutoff) {
          reveal(element);
        }
      }
    };

    const handleScrollOrResize = () => {
      if (!scrollFrame) {
        scrollFrame = requestAnimationFrame(sweepVisible);
      }
    };

    document.documentElement.classList.add("landing-text-motion-ready");
    prepare();

    const mutations = new MutationObserver((records) => {
      if (
        !frame &&
        records.some((record) =>
          Array.from(record.addedNodes).some(
            (node) => node.nodeType === Node.ELEMENT_NODE,
          ),
        )
      ) {
        frame = requestAnimationFrame(prepare);
      }
    });
    for (const container of containers) {
      mutations.observe(container, { childList: true, subtree: true });
    }

    const showAll = () => {
      if (preference.matches) prepared.forEach(reveal);
    };
    preference.addEventListener("change", showAll);
    window.addEventListener("scroll", handleScrollOrResize, { passive: true });
    window.addEventListener("resize", handleScrollOrResize, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(scrollFrame);
      entranceFrames.forEach(cancelAnimationFrame);
      observer.disconnect();
      mutations.disconnect();
      preference.removeEventListener("change", showAll);
      window.removeEventListener("scroll", handleScrollOrResize);
      window.removeEventListener("resize", handleScrollOrResize);
      document.documentElement.classList.remove("landing-text-motion-ready");
      for (const element of prepared) {
        element.classList.remove("landing-text-reveal");
        element.style.removeProperty("--landing-text-delay");
        delete element.dataset.landingTextVisible;
      }
    };
  }, [pathname]);

  return null;
}
