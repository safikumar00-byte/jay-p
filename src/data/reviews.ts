import { getTestimonialsContent, type ReviewEntry } from "@/lib/content";

export type ReviewItem = ReviewEntry;

export const REVIEWS: ReviewItem[] = getTestimonialsContent().reviews;

export function formatClientName(name: string): string {
  return name.toLowerCase().replace(/\b\w/g, (ch) => ch.toUpperCase());
}
