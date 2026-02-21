# Landing Page Plan (Clean SaaS Style)

**Status:** Completed ✅

## Goals

- Communicate the product value for interactive data structure and algorithm visualizations.
- Present a modern, professional, and responsive landing experience with light/dark themes.
- Use shadcn/ui components with Tailwind styling and consistent layout rhythm.

## Section Outline

1. **Hero**
   - Headline: Data Structures & Algorithms, Visualized.
   - Subhead: Interactive graphs, trees, and step‑by‑step algorithm playback.
   - Primary CTA: Start Learning
   - Secondary CTA: Explore Demos
   - Visual: abstract node/edge preview or mock visualization panel.

2. **Feature Highlights**
   - 3–6 cards: Graph Explorer, Tree Builder, Algorithm Playback, Code-to-Visual, Dark Mode, Progress Tracking.

3. **Interactive Preview**
   - Split layout: left text + right interactive preview placeholder.
   - Emphasize real‑time interaction and smooth animations.

4. **Testimonials**
   - 2–3 short quotes from learners/teachers.

5. **FAQ**
   - 4–6 common questions (pricing, access, supported structures, roadmap).

6. **Final CTA**
   - Full‑width call to action with clear next step.

## Component & Layout Mapping (shadcn/ui + Tailwind)

- **Hero**: [`Button`](node_modules/next/dist/docs:1), [`Card`](node_modules/next/dist/docs:1) or custom panel, gradient background, responsive grid.
- **Features**: [`Card`](node_modules/next/dist/docs:1) grid with icons.
- **Preview**: [`Tabs`](node_modules/next/dist/docs:1) or [`Carousel`](node_modules/next/dist/docs:1) if available; otherwise a styled preview container.
- **Testimonials**: [`Card`](node_modules/next/dist/docs:1) with avatar placeholders.
- **FAQ**: [`Accordion`](node_modules/next/dist/docs:1).
- **CTA**: [`Button`](node_modules/next/dist/docs:1) with strong contrast.

## Theming Plan

- Use Tailwind `dark` class support and `bg-background` / `text-foreground` tokens.
- Maintain contrast with subtle borders using `border-border` and muted text `text-muted-foreground`.
- Ensure CTA buttons are high‑contrast in both themes.

## Implementation Steps (for Code Mode)

1. Install shadcn/ui components needed for sections.
2. Replace landing content in [`app/page.tsx`](app/page.tsx) with the new sectioned layout.
3. Add shared layout primitives if needed (e.g., section wrapper, max‑width container).
4. Ensure responsive behavior (stacking, spacing, and typography scaling).
5. Verify light/dark themes across all sections.
6. Update [`docs/Project-Assignment.md`](docs/Project-Assignment.md) after implementation.

## File Touch List

- [`app/page.tsx`](app/page.tsx)
- [`app/globals.css`](app/globals.css) (only if new global styles are necessary)
- [`docs/Project-Assignment.md`](docs/Project-Assignment.md)

## Notes

- Avoid `<a>` for internal `/` navigation; use [`next/link`](node_modules/next/dist/docs:1).
- Use PascalCase folder/component structure if creating new components.
