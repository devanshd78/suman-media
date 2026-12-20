export type BrandTestimonial = {
  id: string;
  quote: string;
  name: string;
  role: string;
  avatar: string;
  brandName: string;
  brandLogoUrl: string;
  brandLogoAlt: string;
};

export const BRAND_TESTIMONIALS: readonly BrandTestimonial[] = [
  {
    id: "deesha-katkar",
    quote:
      "Working with Suman Entertainment and Media and Kedar Joshi has been a wonderful experience. Their professionalism, creative approach, and understanding of influencer collaborations make them a trusted partner. I look forward to more successful collaborations with the team.",
    name: "Deesha Katkar",
    role: "Influencer",
    avatar: "/images/about/deesha-katkar.webp",
    brandName: "Suman Entertainment & Media",
    brandLogoUrl: "/images/logo.png",
    brandLogoAlt: "Suman Entertainment & Media",
  },
  {
    id: "prajakta-mali",
    quote:
      "My Cannes experience with Suman Entertainment and Media was truly memorable. Suman’s professionalism and dedication to showcasing Marathi entertainment on a global platform made the journey special.",
    name: "Prajakta Mali",
    role: "Actress",
    avatar: "/images/about/notable-02.webp",
    brandName: "Abhijat Marathi OTT",
    brandLogoUrl: "/images/landing/abhijat-marathi-ott-hero-logo.png",
    brandLogoAlt: "Abhijat Marathi OTT",
  },
  {
    id: "madhavi-nimkar",
    quote:
      "It’s been a great experience working with Suman Entertainment and Media on Abhijat Marathi’s Fittam Fit Maharashtra. I appreciate the team’s professionalism, creativity, and passion for bringing engaging Marathi content to audiences. Looking forward to continuing this wonderful association!",
    name: "Madhavi Nimkar",
    role: "Actress",
    avatar: "/images/about/madhavi-nimkar.webp",
    brandName: "Abhijat Marathi OTT",
    brandLogoUrl: "/images/landing/abhijat-marathi-ott-hero-logo.png",
    brandLogoAlt: "Abhijat Marathi OTT",
  },
] as const;

export const VERIFIED_ECOSYSTEM_STATS = [
  {
    _key: "verified-films-acquired",
    value: 150,
    suffix: "+",
    decimals: 0,
    useGrouping: false,
    label: "Films Acquired",
  },
  {
    _key: "verified-short-video-views",
    value: 600,
    suffix: "M+",
    decimals: 0,
    useGrouping: false,
    label: "Social Short-Video Views",
  },
  {
    _key: "verified-longform-watch-time",
    value: 2.5,
    suffix: "M hrs",
    decimals: 1,
    useGrouping: false,
    label: "Long-Form Watch Time",
  },
  {
    _key: "verified-ott-watch-time",
    value: 34600,
    suffix: " hrs",
    decimals: 0,
    useGrouping: true,
    label: "Initial OTT Watch Time",
  },
] as const;
