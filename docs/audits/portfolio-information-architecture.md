# Portfolio Information Architecture

## Final website tree

```text
PORTFOLIO
│
├── HOME (/)
│   ├── Home Introduction / Hero (#hero)
│   ├── Curated Figma Works (#curated-works)
│   ├── Featured Projects (#featured-projects)
│   ├── Selected Clients / Brands (#clients-brands)
│   ├── My Graphic Design Wall (#graphic-design-wall)
│   ├── Interactive Experiences (#previous-portfolios)
│   └── Footer / Ask Me (#footer, #ask-me)
│
├── ABOUT (/about)
│   ├── About Hero (#about)
│   ├── Statistics (#stats)
│   ├── Professional Experience (#experience)
│   └── Tech Stack (#tech-stack)
│
├── PROJECTS (/projects)
│   ├── Curated Figma Works (#curated-works)
│   ├── Featured Projects (#featured-projects)
│   └── Selected Clients / Brands (#clients-brands)
│
├── CASE STUDIES (/projects/[slug])
│   ├── Bug Blooms (/projects/bug-blooms)
│   ├── Volt Matrix (/projects/volt-matrix)
│   ├── Urban Sprouts (/projects/urban-sprouts)
│   ├── Siddarth Forex (/projects/siddarth-forex)
│   ├── Lunex (/projects/lunex)
│   ├── Moon Safe Diagnostics (/projects/moon-safe)
│   ├── CredBuddha (/projects/credbuddha)
│   ├── TurboPaisa (/projects/turbopaisa)
│   ├── CVM HRMS (/projects/cvm-hrm)
│   └── School Management System (/projects/school-management-system)
│
├── SUPPORTING ROUTES
│   ├── Start a Project (/start-project)
│   └── Resume (/resume)
│
└── HIDDEN / REDIRECTED ROUTES
    ├── Work With Me (/work-with-me -> /#hero)
    ├── Notes index (/notes -> /)
    └── Note detail (/notes/[slug] -> /)
```

## Route inventory

| Route | Status | Purpose |
| --- | --- | --- |
| `/` | Active | Home introduction and the six target homepage sections |
| `/about` | Active | Professional profile, statistics, experience, and tech stack |
| `/projects` | Active | Curated Figma works, featured projects, and selected clients/brands |
| `/projects/[slug]` | Active | Ten project and case-study detail routes |
| `/start-project` | Active, supporting | Frontend-only project-intake and mailto handoff |
| `/resume` | Active, supporting | Printable resume |
| `/work-with-me` | Hidden redirect | Redirects to the homepage hero |
| `/notes` | Hidden redirect | Redirects to the homepage |
| `/notes/[slug]` | Hidden redirect | Redirects to the homepage |

## Homepage section order

1. Home Introduction / Hero
2. Curated Figma Works
3. Featured Projects
4. Selected Clients / Brands
5. My Graphic Design Wall
6. Interactive Experiences
7. Footer / Ask Me

## About page section order

1. About Hero
2. Statistics
3. Professional Experience
4. Tech Stack

## Projects page section order

1. Curated Figma Works
2. Featured Projects
3. Selected Clients / Brands

The Projects route reuses the same components as the homepage rather than maintaining duplicate implementations.

## Existing versus proposed

| Existing item | Proposed action | Status |
| --- | --- | --- |
| Home sections | Reorder to the target hierarchy | Implemented |
| Work With Me | Merge its hero into the homepage and redirect the old route | Implemented |
| Notes | Remove from navigation and redirect old routes | Implemented |
| Personal Projects | Hide from `/about` and preserve source | Implemented |
| Craftsmanship | Hide from `/about` and preserve source | Implemented |
| Skills | Hide from homepage and preserve source | Implemented |
| Visitor Pass | Hide from homepage and preserve source | Implemented |
| Playlist | Hide from homepage and preserve source | Implemented |
| Businesses | Rename and restructure as Selected Clients / Brands | Implemented |
| Previous Portfolios | Keep, categorize, and improve | Implemented |
| Projects route | Compose existing shared sections instead of a duplicated project grid | Implemented |
| Primary navigation | Home, About, Projects, Ask Me | Implemented |

## Components reused

- `WorkWithMeHero` now provides the homepage introduction.
- `CuratedFigmaWorks` is reused on Home and Projects.
- `FeaturedProjects` is reused on Home and Projects.
- `SelectedClientsBrands` replaces the former `Businesses` component and is reused on Home and Projects.
- `Snapshots` remains the graphic-design gallery.
- `PreviousPortfolios` remains the interactive-experience showcase.
- `Experience` is reused on About.
- `TechStack`, `AboutHero`, `Statistics`, `Footer`, `AppBar`, and `MobileNavigation` remain shared.

## Hidden sections and routes

Hidden from normal user-facing navigation/rendering:

- `/work-with-me`
- `/notes`
- `#personal-projects`
- `#craftsmanship`
- `#skills`
- `#visitor-pass`
- Playlist

Their source files and content remain in the repository. `/work-with-me`, `/notes`, and `/notes/[slug]` redirect to avoid exposing obsolete pages as normal destinations.

## Navigation

The primary navigation contains:

1. Home
2. About
3. Projects
4. Ask Me

The mobile and desktop navigation share the same configuration. Ask Me resolves to the shared footer anchor on the current page.

## Retained case-study routes

| Case study | Route |
| --- | --- |
| Bug Blooms | `/projects/bug-blooms` |
| Volt Matrix | `/projects/volt-matrix` |
| Urban Sprouts | `/projects/urban-sprouts` |
| Siddarth Forex | `/projects/siddarth-forex` |
| Lunex | `/projects/lunex` |
| Moon Safe Diagnostics | `/projects/moon-safe` |
| CredBuddha | `/projects/credbuddha` |
| TurboPaisa | `/projects/turbopaisa` |
| CVM HRMS | `/projects/cvm-hrm` |
| School Management System | `/projects/school-management-system` |

## Missing information

- Actual client/brand names and descriptions for the future Selected Clients / Brands content were not provided.
- The existing selected brand logos and testimonials remain in place; no new client details were invented.
- Temporary or generic labels in the interactive experience catalog remain documented separately.

## Broken or outdated links found and resolved

- Primary navigation referenced `/work-with-me` and `/notes`.
- Footer referenced `/work-with-me`.
- Availability CTA referenced `/work-with-me`.
- Footer FAQ copy referenced `/work-with-me`.
- The Work With Me hero’s secondary CTA referenced `#selected-projects`, which was not present on the homepage.
- The old `#businesses` anchor was replaced by `#clients-brands`.

## Structural recommendations

- Add real client/brand records only after they are provided.
- Keep `/start-project` as the primary conversion action.
- Keep Ask Me in the primary navigation as a section/action rather than a separate page.
- Keep hidden source components available until a later content decision explicitly removes them.
- Consider a section-level Projects filter only after the final client content is available.
