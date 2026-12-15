import { getFooterContent } from "@/lib/content";

function normalizeQuestion(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+/#.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function getQuestionTokens(value: string): Set<string> {
  return new Set(
    normalizeQuestion(value)
      .split(" ")
      .filter((token) => token.length > 1)
  );
}

function findKnowledgeReply(query: string): string | null {
  const { knowledgeBase } = getFooterContent().askMe;
  const normalizedQuery = normalizeQuestion(query);
  const queryTokens = getQuestionTokens(query);
  let bestMatch:
    | { response: string; score: number }
    | undefined;

  for (const entry of knowledgeBase) {
    let entryScore = 0;

    for (const alias of entry.aliases) {
      const normalizedAlias = normalizeQuestion(alias);
      if (!normalizedAlias) continue;

      if (normalizedQuery === normalizedAlias) {
        entryScore = Math.max(entryScore, 100);
        continue;
      }

      if (normalizedQuery.includes(normalizedAlias)) {
        entryScore = Math.max(entryScore, 80 + normalizedAlias.length / 100);
        continue;
      }

      const aliasTokens = getQuestionTokens(normalizedAlias);
      const matchedTokens = [...aliasTokens].filter((token) =>
        queryTokens.has(token)
      ).length;
      const coverage = matchedTokens / aliasTokens.size;

      if (coverage === 1 && aliasTokens.size >= 2) {
        entryScore = Math.max(entryScore, 60 + coverage * 10);
      } else if (coverage >= 0.75 && aliasTokens.size >= 3) {
        entryScore = Math.max(entryScore, 45 + coverage * 10);
      }
    }

    if (entryScore > (bestMatch?.score ?? 0)) {
      bestMatch = { response: entry.response, score: entryScore };
    }
  }

  return bestMatch && bestMatch.score >= 55 ? bestMatch.response : null;
}

export function buildPortfolioFaqReply(query: string, hasImage = false): string {
  const { faqResponses } = getFooterContent().askMe;
  const knowledgeReply = findKnowledgeReply(query);
  if (knowledgeReply) return knowledgeReply;

  if (hasImage) return faqResponses.imageFallback;

  return faqResponses.defaultFallback;
}
