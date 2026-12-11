import { defineArrayMember, defineField, defineType } from "sanity";

export const MARKETING_PAGE_ROUTE_OPTIONS = [
  { title: "About Us (/about)", value: "/about" },
  { title: "Become a Partner (/partners)", value: "/partners" },
  {
    title: "Product: OTT, Digital Platforms & Streaming",
    value: "/products/ott-digital-platforms-streaming",
  },
  { title: "Product: Content Monetization", value: "/products/content-monetization" },
  { title: "Product: AI & Emerging Technology", value: "/products/ai-emerging-technology" },
  { title: "Product: FAST Channel", value: "/products/fast-channel" },
  { title: "Product: Content & Music Library", value: "/products/content-music-library" },
  {
    title: "Product: Publications & Knowledge Platforms",
    value: "/products/publications-knowledge-platforms",
  },
  {
    title: "Product: Intellectual Property Development",
    value: "/products/intellectual-property-development",
  },
  {
    title: "Service: Media & Content Syndication",
    value: "/services/media-content-syndication",
  },
  {
    title: "Service: Music & Audio Experiences",
    value: "/services/music-audio-experiences",
  },
  {
    title: "Service: Live Experiences & Events",
    value: "/services/live-experiences-events",
  },
  {
    title: "Service: Digital Media Networks",
    value: "/services/digital-media-networks",
  },
  {
    title: "Service: Talent & Creator Ecosystem",
    value: "/services/talent-creator-ecosystem",
  },
  {
    title: "Service: Brand Solutions & Advertising",
    value: "/services/brand-solutions-advertising",
  },
  {
    title: "Service: Digital Marketing & Communication",
    value: "/services/digital-marketing-communication",
  },
  {
    title: "Solution: Government & Institutional",
    value: "/solutions/government-institutional",
  },
  {
    title: "Solution: Capital Markets & Investor Communications",
    value: "/solutions/capital-markets-investor-communications",
  },
  {
    title: "Solution: International Business & Partnerships",
    value: "/solutions/international-business-partnerships",
  },
  {
    title: "Solution: Content Acquisition & Distribution",
    value: "/solutions/content-acquisition-distribution",
  },
  { title: "Legal: Privacy Policy (/privacy-policy)", value: "/privacy-policy" },
  { title: "Legal: Terms & Conditions (/terms-and-conditions)", value: "/terms-and-conditions" },
];

export const marketingPageType = defineType({
  name: "marketingPage",
  title: "Product, Service & Solution Pages",
  type: "document",
  groups: [
    { name: "identity", title: "Route & Identity", default: true },
    { name: "hero", title: "Hero" },
    { name: "news", title: "News & Blogs" },
    { name: "prefooter", title: "Pre-Footer CTA" },
    { name: "seo", title: "SEO" },
  ],
  fields: [
    defineField({
      name: "title",
      title: "Page title",
      type: "string",
      group: "identity",
      validation: (rule) => rule.required().max(100),
    }),
    defineField({
      name: "routePath",
      title: "Canonical route path",
      type: "string",
      group: "identity",
      description:
        "Select the website page this Sanity document manages (without locale prefix).",
      options: {
        list: MARKETING_PAGE_ROUTE_OPTIONS,
      },
      validation: (rule) =>
        rule
          .required()
          .regex(/^\/[a-z0-9\-\/]*$/, { name: "canonical-route" })
          .error("Route path must start with '/' and use lowercase kebab-case segments."),
    }),
    defineField({
      name: "eyebrow",
      title: "Hero eyebrow",
      type: "string",
      group: "hero",
      validation: (rule) => rule.max(100),
    }),
    defineField({
      name: "heroHeading",
      title: "Hero heading",
      type: "string",
      group: "hero",
      validation: (rule) => rule.max(200),
    }),
    defineField({
      name: "heroDescription",
      title: "Hero summary",
      type: "text",
      rows: 3,
      group: "hero",
      validation: (rule) => rule.max(420),
    }),
    defineField({
      name: "heroPrimaryCta",
      title: "Primary hero CTA",
      type: "cta",
      group: "hero",
    }),
    defineField({
      name: "heroSecondaryCta",
      title: "Secondary hero CTA",
      type: "cta",
      group: "hero",
    }),
    defineField({
      name: "heroImage",
      title: "Hero / default share image",
      type: "mediaImage",
      group: "hero",
    }),
    defineField({
      name: "heroVideoUrl",
      title: "Hero video URL",
      type: "url",
      group: "hero",
      validation: (rule) => rule.uri({ scheme: ["https", "http"] }),
    }),
    defineField({
      name: "newsSection",
      title: "News & Blogs section override",
      type: "object",
      group: "news",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string", validation: (rule) => rule.max(80) }),
        defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.max(120) }),
        defineField({ name: "cta", title: "Section link", type: "cta" }),
        defineField({
          name: "featuredArticles",
          title: "Featured News & Blog articles",
          description: "Optional curated list. Empty uses the latest published News & Blogs automatically.",
          type: "array",
          of: [defineArrayMember({ type: "reference", to: [{ type: "post" }] })],
          validation: (rule) => rule.max(6).unique(),
        }),
      ],
    }),
    defineField({
      name: "preFooterCta",
      title: "Pre-footer banner override",
      type: "object",
      group: "prefooter",
      fields: [
        defineField({ name: "eyebrow", title: "Eyebrow", type: "string", validation: (rule) => rule.max(80) }),
        defineField({ name: "heading", title: "Heading", type: "string", validation: (rule) => rule.max(160) }),
        defineField({ name: "description", title: "Description", type: "text", rows: 3, validation: (rule) => rule.max(300) }),
        defineField({ name: "image", title: "Background image", type: "mediaImage" }),
        defineField({ name: "cta", title: "Action button", type: "cta" }),
      ],
    }),
    defineField({
      name: "seo",
      title: "SEO",
      type: "seo",
      group: "seo",
    }),
  ],
  preview: {
    select: {
      title: "title",
      subtitle: "routePath",
      media: "heroImage",
    },
  },
});
