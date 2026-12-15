import {
  getSiteConfig,
  getSocialLinks,
  type SocialLinkKey,
} from "@/lib/content";

const site = getSiteConfig();
const rawLinks = getSocialLinks();

export interface SocialLinkItem {
  name: string;
  url: string;
  handle: string;
}

export const socialLinks: Partial<Record<SocialLinkKey, SocialLinkItem>> = rawLinks;
export const CONTACT_EMAIL = site.contactEmail;
export const BOOK_CALL_URL = site.bookingUrl;

export interface ProjectSummary {
  title: string;
  slug: string;
  year: string;
  description: string;
  images: string[];
  thumbnail?: string;
  link?: string;
}
