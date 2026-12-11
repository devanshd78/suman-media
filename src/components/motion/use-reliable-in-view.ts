"use client";

import { type RefObject, useEffect, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

type MarginValue = `${number}${"px" | "%"}`;
type MarginType =
  | MarginValue
  | `${MarginValue} ${MarginValue}`
  | `${MarginValue} ${MarginValue} ${MarginValue}`
  | `${MarginValue} ${MarginValue} ${MarginValue} ${MarginValue}`;

type UseReliableInViewOptions = {
  amount?: "some" | "all" | number;
  margin?: MarginType;
  once?: boolean;
};

/**
 * Combines Framer Motion's `useInView` with a passive scroll/viewport position
 * fallback so elements scrolled into or past the viewport never remain stuck hidden.
 */
export function useReliableInView(
  ref: RefObject<Element | null>,
  { amount = 0.05, margin, once = true }: UseReliableInViewOptions = {},
): boolean {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const normalizedAmount = typeof amount === "number" ? Math.min(amount, 0.08) : amount;
  const isInView = useInView(ref, {
    once,
    amount: normalizedAmount,
    ...(margin ? { margin } : {}),
  });
  const [hasEntered, setHasEntered] = useState(false);

  const shouldReveal = prefersReducedMotion || isInView || (once && hasEntered);

  useEffect(() => {
    if (shouldReveal) {
      return;
    }

    let rafId = 0;

    const checkPosition = () => {
      const node = ref.current;
      if (!node) return;
      const rect = node.getBoundingClientRect();
      const viewportHeight =
        window.innerHeight || document.documentElement.clientHeight;
      if (rect.width === 0 && rect.height === 0) return;

      const isVisibleOrPassed =
        (rect.top <= viewportHeight * 0.98 && rect.bottom >= 0) ||
        (once && rect.bottom < 0);

      if (isVisibleOrPassed) {
        setHasEntered(true);
      }
    };

    const scheduleCheck = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        rafId = 0;
        checkPosition();
      });
    };

    scheduleCheck();
    const fallbackTimer = window.setTimeout(checkPosition, 180);
    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck, { passive: true });

    return () => {
      window.clearTimeout(fallbackTimer);
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
    };
  }, [once, ref, shouldReveal]);

  return shouldReveal;
}
