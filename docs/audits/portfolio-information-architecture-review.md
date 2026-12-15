# Portfolio Information Architecture Review

## Current structure assessment

The portfolio has a clear main-page flow, but it currently mixes several kinds of content:

- Personal profile and professional experience
- Product design and engineering work
- Brand identity work
- Figma case studies
- Graphic-design campaigns
- Interactive HTML experiments
- Visitor interaction and entertainment
- Notes, resume, and lead capture

The current structure is usable because routes are consistent and project details share one dynamic route. The main weakness is that the homepage is long and uses several related but differently named sections, while the primary navigation exposes only the broadest pages.

## Findings

### Duplicate or overlapping content

- `Projects` contains four published project details and four Figma case studies, while `Curated Figma Works` also previews the same four case studies on the homepage.
- `Selected Brand Work` and the project listing overlap around brand identity projects.
- `Featured Projects` and `Selected Projects` on Work With Me both present project summaries.
- `Previous Portfolios` and the 38 standalone HTML assets overlap conceptually; only 33 are in the carousel.
- Multiple wheel, grid, memory, and rewards experiences are variations of the same interaction patterns.

### Navigation problems

- `/start-project` is useful but absent from primary navigation.
- Dynamic project and note routes are discoverable only from their parent lists.
- The homepage has 10 sections but the primary navigation provides no section-level shortcuts.
- “Curated Figma Works” and “Featured Projects” are visually adjacent but represent different content models.
- The `Ask Me` footer is in primary navigation even though it is a supporting action rather than a page.

### Naming inconsistencies

- “Projects” contains both traditional project pages and Figma case studies.
- “CVM HRM” is displayed as “Core Volt Matrix (CVM HRMS)” in the case-study content.
- “Previous Portfolios” is actually a showcase of interactive HTML experiences.
- Several HTML titles are generic (`Document`, `Spin Wheel`, `Success Page`) even when the content is meaningful.

### Unclear or redundant areas

- The 5 omitted HTML experiences are not clearly explained to visitors.
- The 33-item carousel has no category-based entry point in the old design.
- The Work With Me page duplicates project curation from the homepage.
- The `Start a Project` flow is a lead handoff but is not explicitly described as frontend-only in navigation.

### Pages not in primary navigation

- `/start-project`
- `/projects/[slug]`
- `/notes/[slug]`
- Standalone HTML pages

The dynamic routes should remain discoverable from parent pages rather than added to primary navigation.

## Proposed categories

1. **Profile & Introduction**
   - Hero, biography, professional experience
2. **Capabilities**
   - Skills, approach, technology stack
3. **Selected Work**
   - Published projects, brand work, and Figma case studies
4. **Graphic Design**
   - Graphic Design Wall and brand campaign collections
5. **Interactive Experiments**
   - Fintech/loan pages, prize/spin games, puzzle/reward games, rewards/loyalty
6. **Proof & Context**
   - Testimonials, previous work, visitor pass
7. **Content & Credentials**
   - Notes, resume
8. **Contact**
   - Work With Me, Start a Project, Ask Me

## Proposed page grouping

| Current structure | Suggested structure | Reason | Navigation impact | Route change |
| --- | --- | --- | --- | --- |
| Homepage contains profile, work, graphics, experiments, visitor pass, and playlist | Keep the homepage, but group sections under clearer editorial headings or anchor navigation | Improves scanning without removing content | Section-level shortcuts become possible | No |
| Projects mixes projects and Figma case studies | Keep one `/projects` route but visually split it into “Published Projects” and “Figma Case Studies” | The content models are related but distinct | Easier filtering and comparison | No |
| Work With Me repeats project highlights | Keep selected work as a concise conversion-focused subset | Avoids redundant full listings | Better conversion focus | No |
| 33 HTML experiences in one carousel | Keep the carousel, use category navigation and compact pagination | The current flat list is difficult to scan | Faster discovery | No |
| Start a Project absent from navigation | Add a clear “Start a Project” action to the primary navigation after approval | It is an important conversion destination | More direct lead capture | No |
| Ask Me is a primary nav item | Keep it as a footer/action item or secondary utility action | It is not a standalone page | Cleaner primary navigation | No |
| 5 HTML pages omitted from carousel | Keep them separate until purpose/ownership is confirmed | They may be follow-up endpoints or export artifacts | Avoid accidental presentation of internal pages | No |

## Suggested final navigation hierarchy for approval

```text
Primary navigation
├── Home
├── Work
│   ├── Projects
│   └── Case Studies
├── About
├── Notes
├── Resume
└── Start a Project

Utility
└── Ask Me

Homepage
├── Introduction
├── Experience & Capabilities
├── Selected Work
├── Graphic Design
├── Interactive Experiments
├── Testimonials / Visitor Experience
├── Notes / Resume
└── Contact
```

This is a proposal only. No global route or navigation change has been implemented.

## Decisions requiring approval

- Whether `/start-project` should become a primary navigation item.
- Whether “Ask Me” should remain a primary item or move to a utility/footer action.
- Whether Projects should display a visible split between published projects and Figma case studies.
- Whether omitted HTML follow-up pages should remain hidden or receive a separate archive view.
- Whether the homepage should receive section-level navigation.
- Whether the final page ordering should change after the structure is reviewed.
