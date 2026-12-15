# Previous Portfolios Improvements

## Existing implementation assessment

The original section reused `TestimonialCarouselTrack` and `PhoneMockupFrame`, but the experience list was a flat collection of 33 buttons. Indicators rendered all 33 dots, the side panel was long and loosely organized, and the phone frame did not clearly distinguish the device, screen, and browser controls.

## Implemented improvements

### Smartphone mockup

- Refined the frame with a stronger border, realistic rounded corners, subtle ring, and layered shadow.
- Added a recessed top sensor area and a bottom home indicator.
- Preserved the existing status bar, browser controls, iframe scaling, and interaction overlay.
- Kept the same 9:17.5 mobile screen ratio and existing iframe loading behavior.

### Carousel pagination

- Replaced 33 continuous dots with a compact hover-revealed pagination readout.
- The active indicator remains centered when possible and always visible.
- Added a compact `current/total` readout.
- Added ellipses to indicate additional items before/after the visible window.
- Preserved previous/next controls, mouse swipe, touch swipe, and direct indicator selection.
- Indicator targets are touch-friendly at 32px.

### Categorized experience navigation

- Added explicit categories to the 16 active carousel entries.
- Replaced the flat button list with category buttons.
- Selecting a category starts a delayed timed carousel sequence for that category.
- The selected category and active experience remain highlighted.
- Added a visible current experience count.
- Preserved the selected description, highlight, technology, and open-link actions.
- The same panel is used on desktop and mobile with a compact mobile height.

### Categories

| Category | Experiences |
| --- | ---: |
| Fintech & Loan Pages | 4 |
| Prize & Spin Games | 4 |
| Puzzle & Reward Games | 3 |
| Rewards & Loyalty | 5 |

### Responsive behavior

- Desktop uses a categorized panel beside the smartphone.
- Mobile places the categorized panel above the smartphone.
- Category lists scroll internally rather than expanding the page indefinitely.
- The mockup remains centered and uses responsive width constraints.
- The carousel controls remain accessible at mobile and desktop widths.
- The Open action enters the current mockup interaction mode instead of navigating away.
- Category autoplay pauses during interaction and resumes only after the pointer leaves the carousel.

## Files modified

- `src/content/pages/home.json`
- `src/lib/content/types.ts`
- `src/components/pages/home/PreviousPortfolios.tsx`
- `src/components/shared/TestimonialCarousel.tsx`
- `src/components/shared/PhoneMockupFrame.tsx`

## Validation

- TypeScript: passed
- ESLint: passed
- Production build: passed
- All 38 HTML experiences: HTTP 200 in production smoke testing
- Category selection: implemented and type-checked
- Carousel indicators: implemented and type-checked
- Browser automation: unavailable in this environment
- Visual viewport testing and console-error capture: not claimed because browser automation was unavailable

## Remaining decisions

- Whether to include the five omitted HTML experiences in the carousel.
- Whether category labels should be adjusted after product-owner review.
- Whether the section should receive an anchor-level navigation shortcut.
