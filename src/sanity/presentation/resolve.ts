import {
  defineDocuments,
  defineLocations,
  type DocumentLocationResolvers,
} from "sanity/presentation";

function localizedLocations(title: string, path: string) {
  const normalized = path === "/" ? "" : path;
  return [
    { title, href: `/en${normalized}` },
    { title: `${title} (Marathi)`, href: `/mr${normalized}` },
  ];
}

export const locations: DocumentLocationResolvers = {
  marketingPage: defineLocations({
    select: { title: "title", routePath: "routePath" },
    resolve: (doc) => ({
      locations: doc?.routePath
        ? localizedLocations(doc.title || doc.routePath, doc.routePath)
        : localizedLocations("Home", "/"),
    }),
  }),
  service: defineLocations({
    select: { title: "title", slug: "slug.current" },
    resolve: (doc) => ({
      locations: [
        ...(doc?.slug
          ? localizedLocations(doc.title || "Service", `/services/${doc.slug}`)
          : []),
        ...localizedLocations("Home", "/"),
      ],
    }),
  }),
  company: defineLocations({
    select: { title: "name", slug: "slug.current" },
    resolve: () => ({
      locations: localizedLocations("About us", "/about"),
    }),
  }),
  post: defineLocations({
    select: { title: "title", slug: "slug.current" },
    resolve: (doc) => ({
      locations: [
        ...(doc?.slug
          ? localizedLocations(
              doc.title || "News & Blog Article",
              `/news-and-blogs/${doc.slug}`,
            )
          : []),
        ...localizedLocations("All News & Blogs", "/news-and-blogs"),
      ],
    }),
  }),
  siteSettings: defineLocations({
    message: "Global settings are used across all localized website pages.",
    tone: "caution",
  }),
  homePage: defineLocations({
    locations: localizedLocations("Home", "/"),
  }),
  careersPage: defineLocations({
    locations: localizedLocations("Careers", "/careers"),
  }),
  contactPage: defineLocations({
    locations: [
      ...localizedLocations("Contact", "/contact"),
      ...localizedLocations("Contact Form", "/contact/form"),
    ],
  }),
  job: defineLocations({
    locations: localizedLocations("Careers", "/careers"),
  }),
};

export const mainDocuments = defineDocuments([
  { route: "/:locale", filter: `_type == "homePage" && _id == "homePage"` },
  { route: "/:locale/careers", filter: `_type == "careersPage"` },
  { route: "/:locale/contact", filter: `_type == "contactPage"` },
  { route: "/:locale/contact/form", filter: `_type == "contactPage"` },
  { route: "/:locale/services/:slug", filter: `_type == "service" && slug.current == $slug` },
  { route: "/:locale/news-and-blogs/:slug", filter: `_type == "post" && slug.current == $slug` },
  {
    route: "/:locale/products/:slug",
    filter: `_type == "marketingPage" && routePath == "/products/" + $slug`,
  },
  {
    route: "/:locale/services/:slug",
    filter: `_type == "marketingPage" && routePath == "/services/" + $slug`,
  },
  {
    route: "/:locale/solutions/:slug",
    filter: `_type == "marketingPage" && routePath == "/solutions/" + $slug`,
  },
  { route: "/:locale/about", filter: `_type == "marketingPage" && routePath == "/about"` },
  { route: "/:locale/partners", filter: `_type == "marketingPage" && routePath == "/partners"` },
]);
