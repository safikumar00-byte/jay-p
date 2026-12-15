import figmaWorksJson from "@/content/figma-works/figma-works.json";
import type { FigmaWorkContent, FigmaWorksSectionContent } from "./types";

const CONTENT = figmaWorksJson as FigmaWorksSectionContent;

function validateFigmaWorks(records: FigmaWorkContent[]): FigmaWorkContent[] {
  const seenIds = new Set<string>();
  const seenSlugs = new Set<string>();

  for (const work of records) {
    if (!work.id || !work.slug || !work.title) {
      throw new Error(`Invalid Figma work entry: ${JSON.stringify(work.id)}`);
    }
    if (seenIds.has(work.id)) {
      throw new Error(`Duplicate Figma work id: ${work.id}`);
    }
    if (seenSlugs.has(work.slug)) {
      throw new Error(`Duplicate Figma work slug: ${work.slug}`);
    }
    seenIds.add(work.id);
    seenSlugs.add(work.slug);
  }

  return records;
}

const VALIDATED_FIGMA_WORKS = validateFigmaWorks(CONTENT.works);

export function getFigmaWorksContent(): FigmaWorksSectionContent {
  return {
    ...CONTENT,
    works: VALIDATED_FIGMA_WORKS,
  };
}

export function getAllFigmaWorks(): FigmaWorkContent[] {
  return VALIDATED_FIGMA_WORKS;
}

export function getFigmaWorkBySlug(slug: string): FigmaWorkContent | undefined {
  return VALIDATED_FIGMA_WORKS.find((item) => item.slug === slug);
}

export function getAdjacentFigmaWorks(slug: string): {
  work: FigmaWorkContent | undefined;
  prevWork: FigmaWorkContent | undefined;
  nextWork: FigmaWorkContent | undefined;
} {
  const idx = VALIDATED_FIGMA_WORKS.findIndex((item) => item.slug === slug);
  if (idx === -1) {
    return { work: undefined, prevWork: undefined, nextWork: undefined };
  }
  const len = VALIDATED_FIGMA_WORKS.length;
  return {
    work: VALIDATED_FIGMA_WORKS[idx],
    prevWork: VALIDATED_FIGMA_WORKS[(idx - 1 + len) % len],
    nextWork: VALIDATED_FIGMA_WORKS[(idx + 1) % len],
  };
}
