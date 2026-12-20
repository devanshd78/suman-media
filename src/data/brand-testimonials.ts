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

export type LandingBrandTestimonial = {
  id: string;
  brandName: string;
  brandLogoUrl: string;
  brandLogoAlt: string;
  width: number;
  height: number;
  darkOnLight: boolean;
  topSizeClass: string;
  stripSizeClass: string;
  quote: string;
  authorLabel: string;
  roleLabel: string;
};

export const LANDING_BRAND_TESTIMONIALS: readonly LandingBrandTestimonial[] = [
  {
    id: "nh-studioz",
    brandName: "NH Studioz",
    brandLogoUrl: "/images/landing/partners/client-nh-studioz.svg",
    brandLogoAlt: "NH Studioz",
    width: 190,
    height: 112,
    darkOnLight: false,
    topSizeClass: "h-[4.75rem] w-[13rem] sm:h-[5.5rem] sm:w-[15rem]",
    stripSizeClass: "h-[3.5rem] sm:h-[4rem] max-w-[10.5rem]",
    quote:
      "Working with Suman Entertainment has been a positive experience. Their team's coordination, creative understanding and professional approach make collaboration smooth and productive.",
    authorLabel: "Aarav Mehta",
    roleLabel: "Production Coordinator",
  },
  {
    id: "absolut",
    brandName: "Absolut",
    brandLogoUrl: "/images/landing/partners/client-absolut.svg",
    brandLogoAlt: "Absolut",
    width: 226,
    height: 96,
    darkOnLight: false,
    topSizeClass: "h-[3.25rem] w-[14rem] sm:h-[3.75rem] sm:w-[16rem]",
    stripSizeClass: "h-[2.4rem] sm:h-[2.75rem] max-w-[11rem]",
    quote:
      "Partnering with Suman Entertainment has brought creative energy, agile campaign coordination and authentic audience alignment across our digital and experiential brand initiatives.",
    authorLabel: "Brand Partnerships Team",
    roleLabel: "Absolut",
  },
  {
    id: "amatya-investments",
    brandName: "Amatya Investments",
    brandLogoUrl: "/images/landing/partners/client-amatya-investments-light.svg",
    brandLogoAlt: "Amatya Investments",
    width: 62,
    height: 87,
    darkOnLight: false,
    topSizeClass: "h-[4.5rem] w-[12rem] sm:h-[5.25rem] sm:w-[14rem]",
    stripSizeClass: "h-[3.5rem] sm:h-[4rem] max-w-[10.5rem]",
    quote:
      "We value professional relationships built on transparency, communication and mutual understanding. Our interactions with Suman Entertainment have reflected the importance of these qualities.",
    authorLabel: "Vikram Shah",
    roleLabel: "Investment Relations Associate",
  },
  {
    id: "house-of-maharashtra",
    brandName: "House of Maharashtra",
    brandLogoUrl: "/images/landing/partners/client-house-of-maharashtra.svg",
    brandLogoAlt: "House of Maharashtra",
    width: 162,
    height: 96,
    darkOnLight: false,
    topSizeClass: "h-[4.5rem] w-[13rem] sm:h-[5.25rem] sm:w-[15.5rem]",
    stripSizeClass: "h-[3.5rem] sm:h-[4rem] max-w-[11rem]",
    quote:
      "Working with Suman Entertainment has been a meaningful experience. Their team's dedication to promoting Marathi culture, creative storytelling and taking regional entertainment to a global audience is truly commendable.",
    authorLabel: "Team",
    roleLabel: "House of Maharashtra",
  },
  {
    id: "bodhi-tree",
    brandName: "Bodhi Tree",
    brandLogoUrl: "/images/landing/partners/client-bodhi-tree.svg",
    brandLogoAlt: "Bodhi Tree",
    width: 143,
    height: 48,
    darkOnLight: false,
    topSizeClass: "h-[3.5rem] w-[14rem] sm:h-[4.25rem] sm:w-[16rem]",
    stripSizeClass: "h-[2.75rem] sm:h-[3.25rem] max-w-[11.5rem]",
    quote:
      "The team at Suman Entertainment brings dedication and flexibility to its work. Their willingness to collaborate and explore ideas makes them a valuable professional association.",
    authorLabel: "Neha Kapoor",
    roleLabel: "Project Manager",
  },
] as const;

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
