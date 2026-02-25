# UI Intent Brief - CAT Platform Redesign

Date: 2026-02-17
Mode: Reference-first, motion-second

## Product Context

- Screen or feature: Public landing page, learner dashboard, mock test workspace.
- Primary user: CAT aspirants preparing daily and taking timed mocks.
- Core action on this screen: Start practice, manage daily missions, and execute mock tests.

## Reference Inputs

- Screenshot(s): User-provided landing and dashboard reference images in chat.
- Must-match elements:
  - Retro/brutalist visual language with visible black borders and offset depth shadows.
  - Neutral gray canvas with subtle grid pattern.
  - Strong yellow accent blocks and black/white contrast.
  - Dense, card-based information hierarchy.
  - Terminal-like hero panel on landing.
  - Dashboard with left rail, top utility strip, mission cards, and side action panels.
  - Typography direction using `Space Grotesk` and `JetBrains Mono`.
- Can-vary elements:
  - Exact copy text, iconography implementation details, and minor spacing.
  - Micro-interactions as long as they preserve clarity and style.

## Motion Direction

- Style keywords: Crisp, tactile, mechanical, restrained.
- Required animated elements:
  - Button press depth behavior.
  - Card hover lift.
  - Subtle panel reveal on page load.
- Required interaction states:
  - hover, focus-visible, active/pressed, disabled.

## Constraints

- Tech stack: Next.js App Router + Tailwind v4.
- Breakpoints: mobile-first with desktop parity.
- Accessibility constraints:
  - keyboard focus visibility.
  - reduced-motion support.
  - no motion-only status communication.
- Performance constraints:
  - animate `transform` and `opacity` only for major interactions.

## Done Criteria

- Visual match priority:
  1. overall style language
  2. typography and weight hierarchy
  3. card and border/shadow treatment
  4. section structure and spacing
- Interaction behavior checks:
  - pressable CTA buttons
  - clear hover/focus cues
  - no broken layout on mobile
- Console cleanliness: no runtime warnings/errors in normal route rendering.
- Responsive behavior: landing, dashboard, and mock routes usable on mobile and desktop.

