import siteConfigJson from "@/content/site/site-config.json";
import navigationJson from "@/content/site/navigation.json";
import footerJson from "@/content/site/footer.json";
import availabilityJson from "@/content/site/availability.json";
import socialLinksJson from "@/content/site/social-links.json";
import metadataJson from "@/content/seo/metadata.json";
import experienceJson from "@/content/experience/experience.json";
import skillsJson from "@/content/skills/skills.json";
import educationJson from "@/content/education/education.json";
import testimonialsJson from "@/content/testimonials/testimonials.json";
import type {
  AvailabilityContent,
  EducationContent,
  ExperienceContent,
  FooterContent,
  NavigationContent,
  SeoMetadataContent,
  SiteConfig,
  SkillsContent,
  SocialLinksMap,
  TestimonialsContent,
} from "./types";

export function getSiteConfig(): SiteConfig {
  return siteConfigJson as SiteConfig;
}

export function getNavigationContent(): NavigationContent {
  return navigationJson as NavigationContent;
}

export function getFooterContent(): FooterContent {
  return footerJson as FooterContent;
}

export function getAvailabilityContent(): AvailabilityContent {
  return availabilityJson as AvailabilityContent;
}

export function getSocialLinks(): SocialLinksMap {
  return socialLinksJson as SocialLinksMap;
}

export function getSeoMetadata(): SeoMetadataContent {
  return metadataJson as SeoMetadataContent;
}

export function getExperienceContent(): ExperienceContent {
  return experienceJson as ExperienceContent;
}

export function getSkillsContent(): SkillsContent {
  return skillsJson as SkillsContent;
}

export function getEducationContent(): EducationContent {
  return educationJson as EducationContent;
}

export function getTestimonialsContent(): TestimonialsContent {
  return testimonialsJson as TestimonialsContent;
}
