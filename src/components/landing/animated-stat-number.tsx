"use client";

import { LocalizedContent } from "@/components/localization/localized-content";
import { useEffect, useRef } from "react";

type AnimatedStatNumberProps = {
  value: number;
  prefix?: string | null;
  suffix?: string | null;
  delay?: number;
  decimals?: number;
  useGrouping?: boolean;
};

export function AnimatedStatNumber({
  value,
  prefix,
  suffix,
  delay = 0,
  decimals = Number.isInteger(value) ? 0 : 1,
  useGrouping = false,
}: AnimatedStatNumberProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const element = ref.current;

    if (!element || hasAnimated.current) {
      return;
    }

    const formatNumber = (num: number) => {
      if (decimals > 0) {
        return num.toFixed(decimals);
      }
      const rounded = Math.round(num);
      return useGrouping ? rounded.toLocaleString("en-US") : String(rounded);
    };

    const formatValue = (currentValue: number) =>
      `${prefix ?? ""}${formatNumber(currentValue)}${suffix ?? ""}`;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      element.textContent = formatValue(value);
      hasAnimated.current = true;
      return;
    }

    let frameId = 0;
    let timeoutId = 0;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;

        observer.disconnect();

        timeoutId = window.setTimeout(() => {
          const duration = 1400;
          const start = performance.now();

          const tick = (time: number) => {
            const progress = Math.min((time - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const displayValue =
              decimals > 0 ? value * eased : Math.round(value * eased);

            /*
             * Keep the exact existing timing/easing, but update the isolated
             * text node directly instead of forcing a React render every frame.
             */
            element.textContent = formatValue(displayValue);

            if (progress < 1) {
              frameId = window.requestAnimationFrame(tick);
            } else {
              element.textContent = formatValue(value);
              hasAnimated.current = true;
            }
          };

          frameId = window.requestAnimationFrame(tick);
        }, delay);
      },
      {
        threshold: 0.5,
      },
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeoutId);
      window.cancelAnimationFrame(frameId);
    };
  }, [decimals, delay, prefix, suffix, useGrouping, value]);

  return (
    <LocalizedContent>
      <span ref={ref}>
        {prefix ?? ""}
        {decimals > 0 ? (0).toFixed(decimals) : 0}
        {suffix ?? ""}
      </span>
    </LocalizedContent>
  );
}
