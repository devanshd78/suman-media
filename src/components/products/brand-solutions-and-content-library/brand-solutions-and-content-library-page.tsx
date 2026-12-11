import { PreFooterBanner } from "@/components/shared/pre-footer-banner";
import { LocalizedContent } from "@/components/localization/localized-server-content";
import Image from "next/image";
import Link from "@/components/navigation/website-link";
import type { ReactNode } from "react";
import { NewsBlogsSection } from "@/components/landing/news-blogs-section";
import { TextReveal } from "@/components/motion/text-reveal";
import { ScrollTextReveal } from "@/components/ui/scroll-text-reveal";
import styles from "./brand-solutions-and-content-library-page.module.css";
import { Catalogue, LibraryGallery } from "./content-library-catalogue";
import type { CmsFeaturedInsight, CmsMarketingPage } from "@/types/cms";

const brandServices = [
  ["Integrated Marketing Campaigns", "Connecting multiple channels through a unified brand message.", "campaigns.jpg"],
  ["Sponsorship Sales", "Connecting sponsorship opportunities with relevant brands and partners.", "sponsorship.png"],
  ["Brand Partnerships", "Building collaborations between brands, platforms and properties.", "partnerships.png"],
  ["Product Placement", "Integrating brands into relevant entertainment and media content.", "placement.jpg"],
  ["Branded Entertainment", "Bringing brands into engaging content and entertainment experiences.", "entertainment.jpg"],
  ["Media Buying & Planning", "Planning advertising placements across relevant media channels.", "media.png"],
];
const rights = [
  ["Publishing Rights", "Publishing-related rights and ownership information."],
  ["Synchronization Rights", "Opportunities to license music for use alongside visual content."],
  ["Digital Rights Management", "Organising and managing relevant digital content rights."],
];
const steps = [
  ["Understand", "Identify brand goals and audience needs."],
  ["Active", "Define the campaign approach and media opportunities."],
  ["Connect", "Align brands with relevant platforms and partnerships."],
  ["Active", "Coordinate campaign execution across selected channels."],
];
function Chevron() {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7" /></svg>;
}
function Action({ children, gold = false, href = "/contact/form" }: { children: ReactNode; gold?: boolean; href?: string }) {
  return <LocalizedContent>{<Link href={href} className={`${styles.action} ${gold ? styles.goldAction : ""}`}>{children}<Chevron /></Link>}</LocalizedContent>;
}
function StepIcon({ index }: { index: number }) {
  return <svg className={styles.stepIcon} width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {index === 0 ? <><rect x="5" y="7" width="36" height="34" rx="2" fill="#f1ead9"/><path d="M30 7v34M35 15h2M35 23h2M35 31h2"/><circle cx="17" cy="20" r="5"/><path d="M9 34c0-9 16-9 16 0"/></> : index === 1 ? <><path d="M23 3v5M14 45l9-11 10 11"/><rect x="4" y="8" width="38" height="26" rx="2" fill="#f1ead9"/><path d="M15 27v-7M23 27V14M31 27V18"/></> : <><path d="m14 3 10 9L34 3"/><rect x="5" y="12" width="37" height="29" rx="2" fill="#f1ead9"/><path d="M32 12v29M37 20h1M37 28h1M13 33V22"/></>}
  </svg>;
}
export function BrandLibraryPage({
  kind,
  articles,
  cmsPage,
}: {
  kind: "brand" | "library";
  articles?: CmsFeaturedInsight[] | null;
  cmsPage?: CmsMarketingPage | null;
}) {
  const brand = kind === "brand";
  const heroEyebrow =
    cmsPage?.eyebrow?.trim() ||
    (brand ? "Brand Solutions & Advertising" : "Content & Music Library Management");
  const heroTitle =
    cmsPage?.heroHeading?.trim() ||
    (brand
      ? "Bringing Brands and\nAudiences Together."
      : "A library of films, music and cultural content—\norganised for discovery, rights management,\nlicensing and digital distribution.");
  const heroDesc = cmsPage?.heroDescription?.trim();
  const heroCtaLabel =
    cmsPage?.heroPrimaryCta?.label?.trim() ||
    (brand ? "Discuss a Campaign" : "Explore Partnerships");
  const heroCtaHref =
    cmsPage?.heroPrimaryCta?.href?.trim() ||
    (brand ? "/contact/form" : "/partners");

  return <LocalizedContent>{<main className={`${styles.page} ${brand ? styles.brandPage : styles.libraryPage}`}>
    <section className={styles.hero} aria-labelledby="page-title">
      <div className={styles.heroContent}>
        <p className={styles.eyebrow}>{heroEyebrow}</p>
        <TextReveal
          as="h1"
          id="page-title"
          text={heroTitle}
          effect="mask"
          split="words"
          delay={0.15}
        />
        {(heroDesc || brand) && (
          <ScrollTextReveal>
            <p className={styles.intro}>
              {heroDesc || (
                <>
                  We connect brands with relevant audiences through integrated campaigns,
                  <br className={styles.desktopBreak} /> strategic partnerships, branded
                  entertainment and media opportunities.
                </>
              )}
            </p>
          </ScrollTextReveal>
        )}
        <Action href={heroCtaHref}>{heroCtaLabel}</Action>
      </div>
    </section>
    {brand ? <div className={styles.heroMedia}><Image src="/images/brand-solutions-and-content-library/brand-hero.jpg" alt="A creator connecting a brand with an audience through a live broadcast" width={1328} height={588} priority sizes="(max-width: 639px) 100vw, 92vw" /></div> : <LibraryGallery />}
    <section className={`${styles.section} ${brand ? styles.services : styles.library}`} aria-labelledby="capabilities-title">
      <header className={`${styles.sectionHeader} ${!brand ? styles.center : ""}`}>
        <p className={styles.eyebrow}>{brand ? "What We Do" : "Our Capabilities"}</p>
        <TextReveal
          as="h2"
          id="capabilities-title"
          text={brand ? "Brand Solutions That\nCreate Connections." : "Knowledge Across Formats."}
          effect="mask"
          split="words"
        />
      </header>
      {brand ? <ul className={styles.grid}>{brandServices.map(([title, description, asset], i) => <li key={title}>
        <Link href="/contact/form" className={styles.card} aria-label={`Discuss ${title}`}>
          <Image className={styles.cardArt} src={`/images/brand-solutions-and-content-library/${asset}`} alt="" width={428} height={190} sizes="(max-width: 639px) 90vw, (max-width: 1023px) 45vw, 30vw" />
          <div className={styles.cardBody}><span className={styles.number}>{String(i + 1).padStart(2, "0")} —</span><h3>{title}</h3><p>{description}</p><span className={styles.cardLink}><Chevron /></span></div>
        </Link>
      </li>)}</ul> : <Catalogue />}
    </section>
    {brand ? <>
      <section className={`${styles.section} ${styles.journey}`} aria-labelledby="journey-title">
        <header className={`${styles.sectionHeader} ${styles.center}`}><p className={styles.eyebrow}>How Global Journey Starts</p><TextReveal as="h2" id="journey-title" text="From Content to Audience." effect="mask" split="words" /></header>
        <ol className={styles.steps}>{steps.map(([title, description], i) => <li key={i}><StepIcon index={i}/><h3>{title}</h3><p>{description}</p></li>)}</ol>
      </section>
      <section className={styles.project} aria-labelledby="project-title"><div><TextReveal as="h2" id="project-title" text={"Have a Brand\nOpportunity in Mind?"} effect="mask" split="words" /><p>Let&apos;s explore campaign ideas, partnerships and advertising opportunities that align with your goals.</p></div><Action gold>Discuss a Campaign</Action></section>
    </> : <section className={`${styles.section} ${styles.rights}`} aria-labelledby="rights-title">
      <div className={styles.rightsHeader}><div><p className={styles.eyebrow}>AI in Action</p><TextReveal as="h2" id="rights-title" text={"From Content\nto Intelligence"} effect="mask" split="words" /></div><div><p>Explore rights-related services and opportunities for content use, licensing and monetization.</p><Action>Discuss a Project</Action></div></div>
      <ul className={styles.grid}>{rights.map(([title, description], i) => <li key={title} className={styles.rightsCard}><h3>{String(i + 1).padStart(2, "0")}. {title}</h3><p>{description}</p><Action>Talk to an Expert</Action></li>)}</ul>
    </section>}
    <NewsBlogsSection
      eyebrow={cmsPage?.newsSection?.eyebrow || "Latest Announcements"}
      heading={cmsPage?.newsSection?.heading || "News"}
      cta={cmsPage?.newsSection?.cta}
      articles={articles}
    />
    <PreFooterBanner type={brand ? 3 : 4} content={brand ? { imageUrl: "/images/brand-solutions-and-content-library/brand-contact.jpg", cta: { label: "Join as a Partner", href: "/partners" } } : undefined} />
  </main>}</LocalizedContent>;
}
