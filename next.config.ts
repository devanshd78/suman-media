import createNextIntlPlugin from "next-intl/plugin";
import type { NextConfig } from "next";

const isProduction =
  process.env.NODE_ENV === "production";

const allowIndexing =
  process.env.NEXT_PUBLIC_ALLOW_INDEXING !==
  "false";

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "X-DNS-Prefetch-Control",
    value: "on",
  },
  {
    key: "Permissions-Policy",
    value:
      "camera=(), microphone=(), geolocation=(), payment=()",
  },

  ...(!allowIndexing
    ? [
        {
          key: "X-Robots-Tag",
          value:
            "noindex, nofollow, noarchive",
        },
      ]
    : []),

  ...(isProduction
    ? [
        {
          key: "Strict-Transport-Security",
          value:
            "max-age=31536000; includeSubDomains",
        },
      ]
    : []),
];

const nextConfig: NextConfig = {
  output: "standalone",

  poweredByHeader: false,

  experimental: {
    webpackMemoryOptimizations: true,
    cpus: 1,
    /*
     * This project lives on a volume that creates AppleDouble `._*` files.
     * Those files break Turbopack's numeric persistence database filenames
     * when the dev server is restarted, so keep the dev cache in memory.
     */
    turbopackFileSystemCacheForDev: false,
  },

  /*
   * Nginx already handles compression
   * in production.
   */
  compress: false,

  turbopack: {
    root: process.cwd(),
  },

  images: {
    /*
     * Hero currently requests:
     *
     * desktop → 88
     * mobile  → 84
     *
     * 75 remains available as the normal
     * default quality for other images.
     */
    qualities: [75, 84, 88],

    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/**",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/insights",
        destination: "/news-and-blogs",
        permanent: true,
      },
      {
        source: "/insights/:slug",
        destination: "/news-and-blogs/:slug",
        permanent: true,
      },
    ];
  },

  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },

      {
        source: "/api/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "no-store",
          },
        ],
      },

      {
        source: "/studio",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },

      {
        source: "/studio/:path*",
        headers: [
          {
            key: "X-Robots-Tag",
            value: "noindex, nofollow, noarchive",
          },
        ],
      },
    ];
  },
};

export default createNextIntlPlugin("./src/i18n/request.ts")(nextConfig);
