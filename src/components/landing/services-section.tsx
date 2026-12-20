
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

const LANDING_SERVICES: CmsFeaturedService[] = [
  {
    _id: "landing-digital-media-audience-growth",
    title: "Digital Media & Audience Growth",
    slug: "digital-media-networks",
    shortDescription:
      "YouTube networks, creator partnerships, influencer networks, podcast networks & audience growth.",
    imageUrl: "/images/landing/services/services-gallery-2.png",
    imageAlt: "Digital Media & Audience Growth",
  },
  {
    _id: "landing-digital-marketing-communications",
    title: "Digital Marketing & Communications",
    slug: "digital-marketing-communication",
    shortDescription:
      "Social media, performance marketing, content marketing, reputation management & strategic communications.",
    imageUrl: "/images/landing/services/services-gallery-5.png",
    imageAlt: "Digital Marketing & Communications",
  },
  {
    _id: "landing-brand-solutions-advertising",
    title: "Brand Solutions & Advertising",
    slug: "brand-solutions-advertising",
    shortDescription:
      "Integrated campaigns, sponsorships, brand partnerships, product placement & branded entertainment.",
    imageUrl: "/images/landing/services/services-gallery-4.png",
    imageAlt: "Brand Solutions & Advertising",
  },
  {
    _id: "landing-events-experiences",
    title: "Events & Experiences",
    slug: "live-experiences-events",
    shortDescription:
      "Concerts, cultural festivals, corporate events, launches, experiential marketing & public engagement.",
    imageUrl: "/images/landing/services/services-gallery-3.png",
    imageAlt: "Events & Experiences",
  },
  {
    _id: "landing-talent-creator-management",
    title: "Talent & Creator Management",
    slug: "talent-creator-ecosystem",
    shortDescription:
      "Artist, celebrity, influencer, speaker, host and content creator management.",
    imageUrl: "/images/landing/services/services-gallery-6.png",
    imageAlt: "Talent & Creator Management",
  },
  {
    _id: "landing-government-institutional-communications",
    title: "Government & Institutional Communications",
    slug: "/solutions/government-institutional",
    shortDescription:
      "IEC campaigns, public awareness, tourism, heritage, cultural documentation & citizen engagement.",
    imageUrl: "/images/landing/services/services-gallery-9.png",
    imageAlt: "Government & Institutional Communications",
  },
];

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
}: ServicesSectionProps) {
  const visibleServices = LANDING_SERVICES.slice(0, MAX_SERVICES);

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
