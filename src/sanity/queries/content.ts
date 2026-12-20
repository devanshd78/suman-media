import { defineQuery } from "next-sanity";

export const HOME_PAGE_QUERY =
  defineQuery(`
  *[
    _type == "homePage" &&
    _id == "homePage"
  ][0]{
    _id,
    _updatedAt,

    "hero": {
      "videoUrl":
        heroVideo.asset->url,

      "eyebrow":
        heroEyebrow,

      "heading":
        heroHeading,

      "description":
        heroDescription,

      "learnMoreCta":
        heroLearnMoreCta{
          label,
          href,
          style
        },

      "joinNowCta":
        heroJoinNowCta{
          label,
          href,
          style
        }
    },

    aboutEyebrow,
    aboutHeading,
    aboutDescription,

    aboutCta{
      label,
      href,
      style
    },


    servicesEyebrow,
    servicesHeading,

    industriesEyebrow,
    industriesHeading,
    industriesDescription,

    industriesCta{
      label,
      href,
      style
    },

    "newsBlogsEyebrow": insightsEyebrow,
    "newsBlogsHeading": insightsHeading,

    "newsBlogsCta": insightsCta{
      label,
      href,
      style
    },

    stats[0...4]{
      _key,
      value,
      prefix,
      suffix,
      label
    },

    "featuredServices":
      select(
        count(
          coalesce(
            featuredServices,
            []
          )
        ) > 0
          => featuredServices[]->{
            _id,
            title,

            "slug":
              slug.current,

            shortDescription,

            "imageUrl":
              featuredImage.asset->url,

            "imageAlt":
              featuredImage.alt
          },

        *[
          _type == "service" &&
          coalesce(featured, false) == true &&
          defined(featuredImage.asset)
        ]
          | order(title asc)
          [0...8]{
            _id,
            title,

            "slug":
              slug.current,

            shortDescription,

            "imageUrl":
              featuredImage.asset->url,

            "imageAlt":
              featuredImage.alt
          }
      ),

    "featuredNewsBlogs":
      select(
        count(
          coalesce(
            featuredInsights,
            []
          )
        ) > 0
          => featuredInsights[]->{
            _id,
            title,

            "slug":
              slug.current,

            excerpt,

            "imageUrl":
              featuredImage.asset->url,

            "imageAlt":
              featuredImage.alt,

            "imageHotspotX":
              featuredImage.hotspot.x,

            "imageHotspotY":
              featuredImage.hotspot.y,

            publishedAt,

            "authorName":
              author->name,

            "category":
              coalesce(categories[0]->title, "New Launches"),

            readingTimeMinutes
          },

        *[
          _type == "post" &&
          coalesce(featured, false) == true &&
          defined(slug.current) &&
          defined(publishedAt) &&
          defined(featuredImage.asset)
        ]
          | order(publishedAt desc)
          [0...6]{
            _id,
            title,

            "slug":
              slug.current,

            excerpt,

            "imageUrl":
              featuredImage.asset->url,

            "imageAlt":
              featuredImage.alt,

            "imageHotspotX":
              featuredImage.hotspot.x,

            "imageHotspotY":
              featuredImage.hotspot.y,

            publishedAt,

            "authorName":
              author->name,

            "category":
              coalesce(categories[0]->title, "New Launches"),

            readingTimeMinutes
          }
      ),

    "achievement": {
      "eyebrow":
        achievementEyebrow,

      "heading":
        achievementHeading,

      "description":
        achievementDescription,

      "departmentEmblemUrl":
        achievementDepartmentEmblem.asset->url,

      "departmentEmblemAlt":
        select(
          achievementDepartmentEmblem.decorative == true
            => "",
          achievementDepartmentEmblem.alt
        ),

      "governmentSealUrl":
        achievementGovernmentSeal.asset->url,

      "governmentSealAlt":
        select(
          achievementGovernmentSeal.decorative == true
            => "",
          achievementGovernmentSeal.alt
        ),

      "bottomArtworkUrl":
        achievementBottomArtwork.asset->url,

      "bottomArtworkAlt":
        select(
          achievementBottomArtwork.decorative == true
            => "",
          achievementBottomArtwork.alt
        ),

      "cta": {
        "label":
          achievementCta.label,

        "href":
          achievementCta.href,

        "style":
          achievementCta.style
      }
    },

    "partnerSection":
      partnerSection{
        heading,
        description,

        cta{
          label,
          href,
          style
        },

        benefits[0...5]{
          _key,
          title,
          href
        },

        eventHeading,

        "eventImageUrl":
          eventImage.asset->url,

        "eventImageAlt":
          select(
            eventImage.decorative == true
              => "",
            eventImage.alt
          ),

        "eventBadgeUrl":
          eventBadge.asset->url,

        "eventBadgeAlt":
          select(
            eventBadge.decorative == true
              => "",
            eventBadge.alt
          ),

        eventCta{
          label,
          href,
          style
        }
      },

    "cannesSection": {
      "heading":
        coalesce(
          cannesSection.heading,
          partnerSection.eventHeading
        ),

      "description":
        cannesSection.description,

      "cta":
        select(
          defined(cannesSection.cta.label) &&
          defined(cannesSection.cta.href)
            => cannesSection.cta{
              label,
              href,
              style
            },
          partnerSection.eventCta{
            label,
            href,
            style
          }
        ),

      "media":
        cannesSection.media[
          coalesce(enabled, true) == true
        ]{
          _key,
          "mediaType": coalesce(mediaType, "image"),
          caption,
          objectPosition,
          objectFit,

          "imageHotspotX": image.hotspot.x,
          "imageHotspotY": image.hotspot.y,

          "imageUrl":
            image.asset->url,

          "imageAlt":
            select(
              image.decorative == true
                => "",
              image.alt
            ),

          "videoUrl":
            video.asset->url,

          videoLabel,

          "posterUrl":
            poster.asset->url,

          "posterAlt":
            select(
              poster.decorative == true
                => "",
              poster.alt
            )
        }
    },

    "testimonialSection":
      testimonialSection{
        quote,
        personName,
        personRole,
        companyName,

        "companyLogoUrl":
          companyLogo.asset->url,

        "companyLogoAlt":
          select(
            companyLogo.decorative == true
              => "",
            companyLogo.alt
          ),

        "partnerLogos":
          partnerLogos[0...5]{
            _key,
            label,

            "imageUrl":
              image.asset->url,

            "imageAlt":
              select(
                image.decorative == true
                  => "",
                image.alt
              )
          }
      },

    "storyBanner":
      storyBanner{
        eyebrow,
        heading,

        "imageUrl":
          image.asset->url,

        "imageAlt":
          select(
            image.decorative == true
              => "",
            image.alt
          ),

        "badgeUrl":
          badge.asset->url,

        "badgeAlt":
          select(
            badge.decorative == true
              => "",
            badge.alt
          ),

        cta{
          label,
          href,
          style
        }
      },

    "mediaCoverage":
      mediaCoverage{
        eyebrow,
        heading,

        "items":
          items[0...12]{
            _key,
            title,
            href,

            "imageUrl":
              image.asset->url,

            "imageAlt":
              select(
                image.decorative == true
                  => "",
                image.alt
              )
          }
      },

    "founderLetter":
      founderLetter{
        eyebrow,
        heading,
        body,
        founderName,
        founderRole,

        "imageUrl":
          image.asset->url,

        "imageAlt":
          select(
            image.decorative == true
              => "",
            image.alt
          ),

        "signatureUrl":
          signature.asset->url,

        "signatureAlt":
          select(
            signature.decorative == true
              => "",
            signature.alt
          )
      },

    "faqSection":
      faqSection{
        eyebrow,
        heading,
        contactText,
        contactEmail,

        items[]{
          _key,
          question,
          answer
        }
      },

    "careersCta":
      careersCta{
        eyebrow,
        heading,
        description,

        "imageUrl":
          image.asset->url,

        "imageAlt":
          select(
            image.decorative == true
              => "",
            image.alt
          ),

        cta{
          label,
          href,
          style
        }
      }
  }
`);

export const HOME_PAGE_METADATA_QUERY =
  defineQuery(`
  *[
    _type == "homePage" &&
    _id == "homePage"
  ][0]{
    "seo": {
      "title": seo.metaTitle,
      "description": seo.metaDescription,
      "canonicalUrl": seo.canonicalUrl,
      "noIndex": coalesce(seo.noIndex, false),
      "socialImageUrl": seo.socialImage.asset->url,
      "socialImageAlt": seo.socialImage.alt
    },

    "faqSection": faqSection{
      items[]{
        _key,
        question,
        answer
      }
    }
  }
`);

export const SITE_SETTINGS_QUERY =
  defineQuery(`
  *[
    _type == "siteSettings" &&
    _id == "siteSettings"
  ][0]{
    _id,
    _updatedAt,
    brandName,
    legalName,
    description,

    "logoUrl":
      logo.asset->url,

    "logoAlt":
      logo.alt,

    "logoDarkUrl":
      logoDark.asset->url,

    "logoDarkAlt":
      logoDark.alt,

    email,
    phone,
    address,

    socialLinks[]{
      _key,
      platform,
      url
    },

    footer{
      heading,
      description,
      contactCta{ label, href, style },
      partnerHeading,
      partnerDescription,
      partnerCta{ label, href, style },
      growHeading,
      growDescription,
      growCta{ label, href, style },
      marathiWordmark,
      designCredit
    },

    defaultMetaTitle,
    defaultMetaDescription,

    "defaultSocialImageUrl":
      defaultSocialImage.asset->url,

    "defaultSocialImageAlt":
      defaultSocialImage.alt
  }
`);

export const CAREERS_CULTURE_QUERY =
  defineQuery(`
  *[_type == "careersPage"][0]{
    "eyebrow":
      cultureEyebrow,

    "heading":
      cultureHeading,

    "description":
      cultureDescription,

    "slides":
      cultureSlides[
        defined(image.asset) &&
        defined(title) &&
        defined(description)
      ][0...4]{
        _key,
        title,
        description,

        "imageUrl":
          image.asset->url,

        "imageAlt":
          image.alt
      }
  }
`);

export const CAREERS_OPENINGS_QUERY =
  defineQuery(`
  *[_type == "careersPage"][0]{
    "openings":
      openings[
        coalesce(enabled, true) == true
      ]{
        _key,
        title,
        location,
        description,
        responsibilities,
        requirements,
        applyUrl
      }
  }
`);

export const CAREERS_PARTNER_CTA_QUERY =
  defineQuery(`
  *[_type == "careersPage"][0]{
    "heading":
      partnerCtaHeading,

    "imageUrl":
      partnerCtaImage.asset->url,

    "imageAlt":
      partnerCtaImage.alt
  }
`);

export const CONTACT_PAGE_QUERY =
  defineQuery(`
  {
    "cards":
      *[
        _type == "contactPage" &&
        _id == "contactPage"
      ][0].contactCards[
        coalesce(enabled, true) == true &&
        defined(title) &&
        defined(description) &&
        defined(image.asset) &&
        defined(href)
      ][0...3]{
        _key,
        title,
        description,

        "imageUrl":
          image.asset->url,

        "imageAlt":
          image.alt,

        href
      },

    "connectedWorld":
      *[
        _type == "contactPage" &&
        _id == "contactPage"
      ][0]{
        "heading":
          connectedWorldHeading,

        "description":
          connectedWorldDescription,

        "imageUrl":
          connectedWorldImage.asset->url,

        "imageAlt":
          connectedWorldImage.alt
      },

    "contactDetails":
      *[
        _type == "siteSettings" &&
        _id == "siteSettings"
      ][0]{
        email,
        phone,
        address,

        socialLinks[]{
          _key,
          platform,
          url
        }
      },

    "form":
      *[
        _type == "contactPage" &&
        _id == "contactPage"
      ][0]{
        "generalCategories":
          generalFormCategories,

        "partnerCategories":
          partnerFormCategories
      },

    "careersCta":
      *[
        _type == "contactPage" &&
        _id == "contactPage"
      ][0]{
        "heading":
          careersCtaHeading,

        "buttonLabel":
          careersCtaButtonLabel,

        "href":
          careersCtaHref,

        "imageUrl":
          careersCtaImage.asset->url,

        "imageAlt":
          careersCtaImage.alt
      }
  }
`);

export const HOME_FEATURED_COMPANIES_QUERY =
  defineQuery(`
  *[
    _type == "homePage" &&
    _id == "homePage"
  ][0].featuredCompanies[]->{
    _id,
    name,

    "slug":
      slug.current,

    shortDescription,

    "logoUrl":
      logo.asset->url,

    "logoAlt":
      logo.alt,

    "imageUrl":
      featuredImage.asset->url,

    "imageAlt":
      featuredImage.alt,

    websiteUrl,

    "hasDetailPage":
      defined(description) ||
      count(
        coalesce(body, [])
      ) > 0
  }
`);

export const COMPANIES_LIST_QUERY =
  defineQuery(`
  *[
    _type == "company" &&
    defined(slug.current)
  ]
    | order(
        coalesce(featured, false) desc,
        name asc
      )
    [0...8]{
      _id,
      name,

      "slug":
        slug.current,

      shortDescription,

      "logoUrl":
        logo.asset->url,

      "logoAlt":
        logo.alt,

      "imageUrl":
        featuredImage.asset->url,

      "imageAlt":
        featuredImage.alt,

      websiteUrl
    }
`);

export const HOME_FEATURED_PROJECTS_QUERY =
  defineQuery(`
  *[
    _type == "homePage" &&
    _id == "homePage"
  ][0].featuredProjects[]->{
    _id,
    title,

    "slug":
      slug.current,

    client,
    shortDescription,

    "imageUrl":
      featuredImage.asset->url,

    "imageAlt":
      featuredImage.alt,

    projectDate
  }
`);

export const PROJECTS_LIST_QUERY =
  defineQuery(`
  *[
    _type == "project" &&
    defined(slug.current)
  ]
    | order(
        coalesce(featured, false) desc,
        projectDate desc
      )
    [0...6]{
      _id,
      title,

      "slug":
        slug.current,

      client,
      shortDescription,

      "imageUrl":
        featuredImage.asset->url,

      "imageAlt":
        featuredImage.alt,

      projectDate
    }
`);

export const HOME_FEATURED_INSIGHTS_QUERY =
  defineQuery(`
  *[
    _type == "homePage" &&
    _id == "homePage"
  ][0].featuredInsights[]->{
    _id,
    title,

    "slug":
      slug.current,

    excerpt,

    "imageUrl":
      featuredImage.asset->url,

    "imageAlt":
      featuredImage.alt,

    "imageHotspotX":
      featuredImage.hotspot.x,

    "imageHotspotY":
      featuredImage.hotspot.y,

    publishedAt,

    "authorName":
      author->name,

    "category":
      coalesce(categories[0]->title, "New Launches"),

    readingTimeMinutes
  }
`);

export const INSIGHTS_LIST_QUERY =
  defineQuery(`
  *[
    _type == "post" &&
    defined(slug.current) &&
    defined(publishedAt)
  ]
    | order(publishedAt desc)
    [0...6]{
      _id,
      title,

      "slug":
        slug.current,

      excerpt,

      "imageUrl":
        featuredImage.asset->url,

      "imageAlt":
        featuredImage.alt,

      "imageHotspotX":
        featuredImage.hotspot.x,

      "imageHotspotY":
        featuredImage.hotspot.y,

      publishedAt,

      "authorName":
        author->name,

      "category":
        coalesce(categories[0]->title, "New Launches"),

      readingTimeMinutes
    }
`);

export const SERVICE_BY_SLUG_QUERY =
  defineQuery(`
  *[
    _type == "service" &&
    slug.current == $slug
  ][0]{
    _id,
    _type,
    _updatedAt,
    title,

    "slug":
      slug.current,

    "description":
      coalesce(
        shortDescription,
        description
      ),

    "imageUrl":
      featuredImage.asset->url,

    "imageAlt":
      featuredImage.alt,

    "seo": {
      "title":
        seo.metaTitle,

      "description":
        seo.metaDescription,

      "canonicalUrl":
        seo.canonicalUrl,

      "noIndex":
        coalesce(
          seo.noIndex,
          false
        ),

      "socialImageUrl":
        seo.socialImage.asset->url,

      "socialImageAlt":
        seo.socialImage.alt
    }
  }
`);

export const COMPANY_BY_SLUG_QUERY =
  defineQuery(`
  *[
    _type == "company" &&
    slug.current == $slug
  ][0]{
    _id,
    _type,
    _updatedAt,

    "title":
      coalesce(name, title),

    "slug":
      slug.current,

    "description":
      coalesce(
        shortDescription,
        description
      ),

    "seo": {
      "title":
        seo.metaTitle,

      "description":
        seo.metaDescription,

      "canonicalUrl":
        seo.canonicalUrl,

      "noIndex":
        coalesce(
          seo.noIndex,
          false
        ),

      "socialImageUrl":
        seo.socialImage.asset->url,

      "socialImageAlt":
        seo.socialImage.alt
    }
  }
`);

export const INSIGHT_BY_SLUG_QUERY =
  defineQuery(`
  *[
    _type == "post" &&
    slug.current == $slug
  ][0]{
    _id,
    _type,
    _updatedAt,
    title,

    "slug":
      slug.current,

    "description":
      coalesce(
        excerpt,
        description
      ),

    publishedAt,

    "seo": {
      "title":
        seo.metaTitle,

      "description":
        seo.metaDescription,

      "canonicalUrl":
        seo.canonicalUrl,

      "noIndex":
        coalesce(
          seo.noIndex,
          false
        ),

      "socialImageUrl":
        seo.socialImage.asset->url,

      "socialImageAlt":
        seo.socialImage.alt
    }
  }
`);

export const SITEMAP_DOCUMENTS_QUERY =
  defineQuery(`
  *[
    _type in [
      "service",
      "company",
      "post"
    ] &&
    defined(slug.current) &&
    coalesce(
      seo.noIndex,
      false
    ) != true
  ]{
    _type,

    "slug":
      slug.current,

    _updatedAt
  }
`);

export const MARKETING_PAGE_BY_PATH_QUERY =
  defineQuery(`
  *[
    _type == "marketingPage" &&
    routePath == $routePath
  ][0]{
    _id,
    _type,
    _updatedAt,
    title,
    routePath,
    eyebrow,
    heroHeading,
    heroDescription,

    heroPrimaryCta{
      label,
      href,
      style
    },

    heroSecondaryCta{
      label,
      href,
      style
    },

    "heroImageUrl":
      heroImage.asset->url,

    "heroImageAlt":
      select(
        heroImage.decorative == true => "",
        heroImage.alt
      ),

    heroVideoUrl,

    "newsSection": newsSection{
      eyebrow,
      heading,
      cta{
        label,
        href,
        style
      },
      "featuredArticles": featuredArticles[]->{
        _id,
        title,
        "slug": slug.current,
        excerpt,
        "imageUrl": featuredImage.asset->url,
        "imageAlt": featuredImage.alt,
        "imageHotspotX": featuredImage.hotspot.x,
        "imageHotspotY": featuredImage.hotspot.y,
        publishedAt,
        "authorName": author->name,
        "category": categories[0]->title
      }
    },

    "preFooterCta": preFooterCta{
      eyebrow,
      heading,
      description,
      "imageUrl": image.asset->url,
      "imageAlt": select(
        image.decorative == true => "",
        image.alt
      ),
      cta{
        label,
        href,
        style
      }
    },

    "seo": {
      "title": seo.metaTitle,
      "description": seo.metaDescription,
      "canonicalUrl": seo.canonicalUrl,
      "noIndex": coalesce(seo.noIndex, false),
      "socialImageUrl": seo.socialImage.asset->url,
      "socialImageAlt": seo.socialImage.alt
    }
  }
`);

export const MARKETING_PAGE_METADATA_QUERY =
  defineQuery(`
  *[
    _type == "marketingPage" &&
    routePath == $routePath
  ][0]{
    _id,
    _type,
    _updatedAt,
    title,
    routePath,
    "description": heroDescription,
    "heroImageUrl": heroImage.asset->url,
    "heroImageAlt": heroImage.alt,
    "seo": {
      "title": seo.metaTitle,
      "description": seo.metaDescription,
      "canonicalUrl": seo.canonicalUrl,
      "noIndex": coalesce(seo.noIndex, false),
      "socialImageUrl": seo.socialImage.asset->url,
      "socialImageAlt": seo.socialImage.alt
    }
  }
`);

export const SITEMAP_MARKETING_PAGES_QUERY =
  defineQuery(`
  *[
    _type == "marketingPage" &&
    defined(routePath)
  ]{
    routePath,
    _updatedAt,
    "noIndex": coalesce(seo.noIndex, false)
  }
`);
