import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import { ContactPageContent } from "@/components/contact-us/contact-page";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildMarketingJsonLd } from "@/lib/seo/marketing-page";
import { getContactPageContent } from "@/sanity/lib/data";

const CONTACT_TITLE = "Contact Us";
const CONTACT_DESCRIPTION =
  "Contact Suman Media & Entertainment for business and general enquiries.";
const CONTACT_IMAGE = "/images/contact-us/contact-us.png";

export async function generateMetadata() {
  return localizeMetadata(
    createPageMetadata(CONTACT_TITLE, CONTACT_DESCRIPTION, "/contact", {
      image: CONTACT_IMAGE,
      imageAlt: "Contact Suman Entertainment & Media",
    }),
  );
}

export default async function ContactPage() {
  const [content, locale] = await Promise.all([
    getContactPageContent(),
    getLocale(),
  ]);

  const jsonLd = buildMarketingJsonLd({
    path: "/contact",
    locale,
    title: CONTACT_TITLE,
    description: CONTACT_DESCRIPTION,
    image: content?.connectedWorld?.imageUrl || CONTACT_IMAGE,
    type: "ContactPage",
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <ContactPageContent content={content} />
      </>
    </LocalizedContent>
  );
}
