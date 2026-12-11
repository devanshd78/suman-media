import { getLocale } from "next-intl/server";
import { localizeMetadata } from "@/i18n/server";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import ContactFormPage, {
  type ContactFormMode,
} from "@/components/contact-us/contact-form/contact-form";
import { StructuredDataScript } from "@/components/seo/structured-data-script";
import { createPageMetadata } from "@/lib/seo/metadata";
import { buildMarketingJsonLd } from "@/lib/seo/marketing-page";
import { getContactPageContent } from "@/sanity/lib/data";

const FORM_TITLE = "Start a Conversation";
const FORM_DESCRIPTION =
  "Contact Suman Media & Entertainment about services, investment and partnership opportunities.";
const FORM_IMAGE = "/images/contact-us/contact-us.png";

export async function generateMetadata() {
  return localizeMetadata(
    createPageMetadata(FORM_TITLE, FORM_DESCRIPTION, "/contact/form", {
      image: FORM_IMAGE,
      imageAlt: "Contact Suman Entertainment & Media",
    }),
  );
}

type ContactFormRouteProps = {
  searchParams: Promise<{
    type?: string | string[];
  }>;
};

function firstQueryValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

function contactFormMode(value: string | undefined): ContactFormMode {
  if (value === "partnership" || value === "partner") return "partnership";
  if (value === "investor") return "investor";
  return "general";
}

export default async function ContactFormRoute({
  searchParams,
}: ContactFormRouteProps) {
  const [query, content, locale] = await Promise.all([
    searchParams,
    getContactPageContent(),
    getLocale(),
  ]);
  const mode = contactFormMode(firstQueryValue(query.type));
  const jsonLd = buildMarketingJsonLd({
    path: "/contact/form",
    locale,
    title: FORM_TITLE,
    description: FORM_DESCRIPTION,
    image: FORM_IMAGE,
    type: "ContactPage",
    breadcrumbs: [
      { name: "Home", path: "/" },
      { name: "Contact Us", path: "/contact" },
      { name: FORM_TITLE, path: "/contact/form" },
    ],
  });

  return (
    <LocalizedContent>
      <>
        <StructuredDataScript data={jsonLd} />
        <ContactFormPage
          mode={mode}
          email={content?.contactDetails?.email}
          phone={content?.contactDetails?.phone}
          generalCategories={content?.form?.generalCategories}
          partnerCategories={content?.form?.partnerCategories}
        />
      </>
    </LocalizedContent>
  );
}
