
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { ClientLogoMarquee } from "@/components/shared/client-logo-marquee";
import {
  plusJakartaSans as plusJakarta,
} from "@/lib/fonts";

import type {
  CmsFeaturedService,
} from "@/types/cms";

import {
  ServicesScrollGallery,
} from "./services-scroll-gallery";

/* ============================================================
   CONFIG
   ============================================================ */

const MAX_SERVICES = 6;

/* ============================================================
   TYPES
   ============================================================ */

type ServicesSectionProps = {
  eyebrow?: string | null;
  heading?: string | null;
  services: CmsFeaturedService[];
};

/* ============================================================
   PARTNERS STRIP
   ============================================================ */

function PartnersStrip() {
  return (
    <ClientLogoMarquee
      theme="dark"
      ariaLabel="Selected industry partners"
      className="min-h-[8rem] py-10 sm:min-h-[9rem] sm:py-12 lg:min-h-[11rem] lg:py-14"
    />
  );
}

/* ============================================================
   SERVICES
   ============================================================ */

export function ServicesSection({
  eyebrow,
  heading,
  services,
}: ServicesSectionProps) {
  const visibleServices = services.slice(0, MAX_SERVICES);

  if (
    visibleServices.length ===
    0
  ) {
    return null;
  }

  return <LocalizedContent>{(
    <section
      id="services"
      aria-labelledby="services-heading"
      className={`
        ${plusJakarta.className}

        relative
        w-full
        bg-black
        [overflow-x:clip]
      `}
    >
      <span id="capabilities" className="absolute top-0 scroll-mt-24" aria-hidden="true" />
      <ServicesScrollGallery
        eyebrow={
          eyebrow?.trim() ||
          "Our Services"
        }
        heading={
          heading?.trim() ||
          "What We Really Do?"
        }
        services={
          visibleServices
        }
      />

      <div
        className="
          relative
          z-30
          w-full
        "
      >
        <PartnersStrip />
      </div>
    </section>
  )}</LocalizedContent>;
}
