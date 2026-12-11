import type { SchemaTypeDefinition } from "sanity";
import { siteTranslationType } from "./documents/site-translation";
import { authorType } from "./documents/author";
import { categoryType } from "./documents/category";
import { careersPageType } from "./documents/careers-page";
import { contactPageType } from "./documents/contact-page";
import { companyType } from "./documents/company";
import { homePageType } from "./documents/home-page";
import { industryType } from "./documents/industry";
import { jobType } from "./documents/job";
import { marketingPageType } from "./documents/marketing-page";
import { postType } from "./documents/post";
import { projectType } from "./documents/project";
import { serviceType } from "./documents/service";
import { siteSettingsType } from "./documents/site-settings";
import { ctaType } from "./objects/call-to-action";
import { mediaImageType } from "./objects/media-image";
import { portableTextType } from "./objects/portable-text";
import { seoImageType } from "./objects/seo-image";
import { seoType } from "./objects/seo";

export const schemaTypes: SchemaTypeDefinition[] = [
  siteTranslationType,
  seoImageType,
  mediaImageType,
  ctaType,
  seoType,
  portableTextType,
  siteSettingsType,
  homePageType,
  careersPageType,
  contactPageType,
  marketingPageType,
  serviceType,
  companyType,
  industryType,
  projectType,
  postType,
  authorType,
  categoryType,
  jobType,
];
