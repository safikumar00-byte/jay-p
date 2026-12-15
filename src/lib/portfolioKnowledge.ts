import {
  getAllFigmaWorks,
  getAllProjects,
  getExperienceContent,
  getFooterContent,
  getResumeContent,
  getSkillsContent,
  getSiteConfig,
} from "@/lib/content";

interface KnowledgeDocument {
  id: string;
  searchText: string;
  content: string;
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9+/#.-]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function tokenize(value: string): Set<string> {
  return new Set(
    normalize(value)
      .split(" ")
      .filter((token) => token.length > 1)
  );
}

function buildKnowledgeDocuments(): KnowledgeDocument[] {
  const footer = getFooterContent();
  const site = getSiteConfig();
  const experience = getExperienceContent();
  const resume = getResumeContent();
  const skills = getSkillsContent();

  const documents: KnowledgeDocument[] = [
    ...footer.askMe.knowledgeBase.map((entry) => ({
      id: entry.id,
      searchText: `${entry.id} ${entry.aliases.join(" ")}`,
      content: entry.response,
    })),
    ...getAllFigmaWorks().map((work) => ({
      id: `figma-${work.slug}`,
      searchText: `${work.title} ${work.subtitle} ${work.tools.join(" ")} ${work.focusAreas.join(" ")}`,
      content: `${work.title} (${work.subtitle}) — ${work.overview} Role: ${work.role || "Interface design"}. Route: /projects/${work.slug}.${work.sourceLinks.prototype ? ` Interactive prototype: ${work.sourceLinks.prototype}` : ""}${work.sourceLinks.liveApp ? ` Live application: ${work.sourceLinks.liveApp}` : ""}`,
    })),
    ...getAllProjects().map((project) => ({
      id: `project-${project.slug}`,
      searchText: `${project.title} ${project.category} ${project.tags.join(" ")} ${project.technologies.join(" ")}`,
      content: `${project.title} — ${project.description} Role: ${project.role}. Deliverables and scope: ${project.challenge} Route: /projects/${project.slug}.${project.links.live ? ` External project link: ${project.links.live}` : ""}`,
    })),
    {
      id: "profile",
      searchText: "profile background role location experience industries",
      content: `${site.ownerName} is a ${site.roleTitle} based in ${site.location}. ${resume.summary}`,
    },
    {
      id: "experience",
      searchText: "professional experience employment career tekwissen intexm hospital",
      content: experience.resumeHistory
        .map(
          (entry) =>
            `${entry.company}: ${entry.role} (${entry.period}). ${entry.bullets.join(" ")} Tools: ${entry.tech}.`
        )
        .join("\n"),
    },
    {
      id: "skills",
      searchText: "skills technologies tools frontend backend mobile design",
      content: skills.resumeSkillGroups
        .map((group) => `${group.category}: ${group.items}`)
        .join("\n"),
    },
    {
      id: "contact",
      searchText: "contact email phone linkedin behance resume project enquiry",
      content: `Contact ${site.ownerName} at ${site.contactEmail}, phone +91 8790549591, LinkedIn https://www.linkedin.com/in/sunilkumarvzg, Behance https://www.behance.net/8fc59bee. Project enquiries: /start-project. Resume: /resume.`,
    },
  ];

  return documents;
}

const KNOWLEDGE_DOCUMENTS = buildKnowledgeDocuments();

export function retrievePortfolioContext(
  question: string,
  limit = 5,
  maxCharacters = 9000
): string {
  const queryTokens = tokenize(question);
  const normalizedQuestion = normalize(question);

  const ranked = KNOWLEDGE_DOCUMENTS.map((document) => {
    const documentTokens = tokenize(document.searchText);
    let score = 0;

    for (const token of queryTokens) {
      if (documentTokens.has(token)) score += 2;
      if (normalize(document.searchText).includes(token)) score += 1;
    }

    if (
      normalizedQuestion.length > 3 &&
      normalize(document.searchText).includes(normalizedQuestion)
    ) {
      score += 12;
    }

    return { document, score };
  })
    .sort((a, b) => b.score - a.score)
    .filter((item) => item.score > 0)
    .slice(0, limit);

  if (ranked.length === 0) {
    ranked.push(
      ...KNOWLEDGE_DOCUMENTS.filter((document) =>
        ["profile", "experience", "contact"].includes(document.id)
      ).map((document) => ({ document, score: 1 }))
    );
  } else {
    const hasProfile = ranked.some((item) => item.document.id === "profile");
    if (!hasProfile) {
      const profile = KNOWLEDGE_DOCUMENTS.find(
        (document) => document.id === "profile"
      );
      if (profile) ranked.push({ document: profile, score: 0 });
    }
  }

  const contextParts: string[] = [];
  let characterCount = 0;

  for (const { document } of ranked) {
    const remaining = maxCharacters - characterCount;
    if (remaining <= 0) break;

    const content =
      document.content.length > remaining
        ? `${document.content.slice(0, remaining - 3)}...`
        : document.content;

    contextParts.push(`[${document.id}]\n${content}`);
    characterCount += content.length + document.id.length + 3;
  }

  return contextParts.join("\n\n");
}
