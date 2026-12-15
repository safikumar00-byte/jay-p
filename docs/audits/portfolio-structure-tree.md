# Portfolio Structure Tree

> This document records the pre-restructuring audit. The implemented structure is documented in [portfolio-information-architecture.md](./portfolio-information-architecture.md).

## Summary

- Next.js route files: **9** (`7` static page routes and `2` dynamic route patterns).
- Accessible static Next.js URLs: **7**.
- Dynamic project/case-study URLs: **8**.
- Dynamic note URLs: **4**.
- Homepage sections: **10**.
- Published project/case-study detail pages: **8** (4 brand/project details and 4 Figma case studies).
- Standalone HTML experiences: **38**.
- Carousel experiences: **16**.

## Complete human-readable tree

```text
PORTFOLIO
│
├── Home (/)
│   ├── Hero / Introduction (no anchor ID)
│   ├── Professional Experience (#experience)
│   ├── Curated Figma Works (#curated-works)
│   ├── Featured Projects (#featured-projects)
│   ├── Selected Brand Work (#businesses)
│   ├── Skills (#skills)
│   ├── My Graphic Design Wall (#graphic-design-wall)
│   ├── Interactive Experiences (#previous-portfolios)
│   │   ├── Fintech & Loan Pages (4)
│   │   ├── Prize & Spin Games (4)
│   │   ├── Puzzle & Reward Games (3)
│   │   └── Rewards & Loyalty (5)
│   ├── Visitor Pass (#visitor-pass)
│   ├── Playlist (no anchor ID)
│   └── Footer / Ask Me (#footer, #ask-me)
│
├── Work With Me (/work-with-me)
│   ├── Hero (#hero)
│   ├── Selected Projects (#selected-projects)
│   └── Mosaic / Service Presentation (no anchor ID)
│
├── About (/about)
│   ├── About Hero (#about)
│   ├── Statistics (#stats)
│   ├── Approach (#approach)
│   ├── Tech Stack (#tech-stack)
│   ├── Personal Projects (#personal-projects)
│   └── Capabilities / Craftsmanship (#craftsmanship)
│
├── Projects (/projects)
│   ├── Published Brand / Product Projects (4)
│   │   ├── Bug Blooms (/projects/bug-blooms)
│   │   ├── Volt Matrix (/projects/volt-matrix)
│   │   ├── Urban Sprouts (/projects/urban-sprouts)
│   │   └── Siddarth Forex (/projects/siddarth-forex)
│   └── Curated Figma Case Studies (4)
│       ├── CredBuddha (/projects/credbuddha)
│       ├── TurboPaisa (/projects/turbopaisa)
│       ├── CVM HRM (/projects/cvm-hrm)
│       └── School Management System (/projects/school-management-system)
│
├── Project Detail (/projects/[slug])
│   ├── Project detail layout
│   ├── Image gallery
│   ├── Live application link, where available
│   ├── Previous/next project navigation
│   └── Figma case-study layout
│       ├── Interactive screen showcase
│       ├── User-flow diagram
│       ├── State-flow gallery
│       ├── Screen gallery
│       ├── Figma embed
│       └── Prototype/live application links
│
├── Notes (/notes)
│   ├── Notes index (#notes)
│   └── Note detail (/notes/[slug])
│       ├── how-not-to-get-your-fiverr-account-dead
│       ├── 10-best-ui-ux-design-practices
│       ├── 5-web-development-tips
│       └── 5-figma-tips
│
├── Resume (/resume)
│   └── Printable resume document (#resume)
│
└── Start a Project (/start-project)
    ├── Project type
    ├── Contact details
    ├── Timeline and role
    ├── Project brief
    └── Mailto handoff / local-only confirmation
```

## Route inventory

| Route pattern | Type | Purpose | Navigation visibility |
| --- | --- | --- | --- |
| `/` | Static Next.js page | Portfolio homepage | Primary navigation |
| `/work-with-me` | Static Next.js page | Services, selected work, and service presentation | Primary navigation |
| `/about` | Static Next.js page | Profile, statistics, approach, and capabilities | Primary navigation |
| `/projects` | Static Next.js page | Published projects and Figma case-study index | Primary navigation |
| `/projects/[slug]` | Dynamic Next.js route | 8 published project/case-study details | Reached from projects and homepage |
| `/notes` | Static Next.js page | Article index | Primary navigation |
| `/notes/[slug]` | Dynamic Next.js route | 4 article details | Reached from notes |
| `/resume` | Static Next.js page | Resume and print/download workflow | Primary navigation |
| `/start-project` | Static Next.js page | Frontend-only project-intake handoff | Not in primary navigation; linked from Work With Me and footer |

## Homepage section order

1. Hero / Introduction
2. Professional Experience
3. Curated Figma Works
4. Featured Projects
5. Selected Brand Work
6. Skills
7. My Graphic Design Wall
8. Interactive Experiences
9. Visitor Pass
10. Playlist

The footer is a shared supporting area, not a homepage section. Its `Ask Me` block is reachable at `/#ask-me`.

## Navigation relationships

- Primary desktop/mobile navigation links to Home, Work With Me, About, Projects, Notes, Resume, and Ask Me.
- `/start-project` is intentionally absent from the primary navigation but is linked from Work With Me and the footer.
- Project cards link to `/projects/[slug]`.
- Figma case studies also use `/projects/[slug]`; the route selects the appropriate detail component from content.
- Note cards link to `/notes/[slug]`.
- Home and Work With Me link to project and lead-capture destinations.
- The 16 carousel entries are embedded in the homepage and are not separate Next.js routes.
- The 38 HTML files are static public assets, not Next.js routes.

## Standalone HTML experience groups

See [interactive-experiences-catalog.md](./interactive-experiences-catalog.md).

## Supporting and utility pages/assets

- `/resume` can print or download the resume PDF.
- `/start-project` prepares a mailto handoff and explicitly does not claim server persistence.
- Public HTML experiences remain standalone assets under `public/mine/html-categories/`.
- Public PDFs, images, videos, fonts, and GLB assets support the Next.js pages but are not routes.
