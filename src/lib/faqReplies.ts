import { getFooterContent } from "@/lib/content";

export function buildPortfolioFaqReply(query: string, hasImage = false): string {
  const { faqResponses } = getFooterContent().askMe;
  const q = query.toLowerCase();

  if (q.includes("easter egg")) return faqResponses.easterEggs;
  if (q.includes("stack") || q.includes("tech") || q.includes("skill")) {
    return faqResponses.techStack;
  }
  if (q.includes("project") || q.includes("work") || q.includes("case")) {
    return faqResponses.projects;
  }
  if (q.includes("available") || q.includes("freelance") || q.includes("hire")) {
    return faqResponses.availability;
  }
  if (q.includes("touch") || q.includes("contact") || q.includes("email")) {
    return faqResponses.contact;
  }
  if (hasImage) return faqResponses.imageFallback;

  return faqResponses.defaultFallback;
}
