# Master Frontend Design & Motion System (Anti-AI Slop)

This document is the design and motion source of truth for the Care Associate frontend. Apply it to new UI and use it when refactoring existing UI. Preserve the product's healthcare context, accessibility, trust, and clear service information.

---

## Part 1: Human Touch & Anti-AI Slop

### 1. Visual hierarchy and layout discipline

- Avoid generic, repetitive three-column card grids with identical icons and centered text.
- Prefer asymmetric editorial layouts, varied bento spans, clear left-aligned typography, and layouts shaped around the content.
- Use intentional whitespace and a consistent section rhythm. Large section spacing is a principle, not a fixed requirement: adapt it to viewport size and content density.
- Do not style every box with a border, shadow, and contrasting background. Choose the smallest set of treatments that establishes hierarchy.
- Design for the actual content and task. Do not add decorative elements that compete with booking, care information, or other primary actions.

### 2. Color and surface craft

- Do not use generic neon purple-to-cyan gradients, glowing blobs, or overly saturated default utility colors as decoration.
- Prefer warm neutrals, off-whites, and deep charcoal foundations, with one deliberate high-contrast accent used sparingly.
- The accent should support the Care Associate brand and preserve clear healthcare affordances; do not replace established brand colors without reviewing contrast and product consistency.
- Use subtle grain only when it improves the composition and does not reduce legibility or performance.
- Prefer hairline dividers and restrained, layered shadows over harsh drop shadows.
- Verify text, controls, focus indicators, and meaningful graphics for WCAG contrast. Never sacrifice accessibility for palette purity.

### 3. Typography and copywriting

- Pair expressive display headings with highly readable body text.
- Display headings should generally use tight tracking and a line-height around 1.05–1.15; body copy should generally use a line-height around 1.6 and a readable measure of roughly 60–65 characters.
- Define a consistent type scale, font roles, weights, and fallback stacks. Avoid competing font systems.
- Write crisp, specific, human, benefit-led copy.
- Avoid empty buzzwords and generic claims such as “Elevate your workflow,” “Unleash the power,” “Seamless experience,” and “Next-gen solution.”
- Preserve accurate healthcare scope, emergency guidance, eligibility, pricing, and legal disclaimers. Never invent clinical promises.
- Do not use decorative emoji spam. Use a consistent icon family or bespoke SVGs with consistent stroke weight (around 1.5px), accessible names where needed, and hidden semantics for decoration.

---

## Part 2: Natural Physics & Motion Design

### 1. Core motion philosophy

- Motion must guide attention, confirm an action, or communicate spatial relationships. Do not animate for decoration alone.
- Keep micro-interactions fast and interruptible, typically 150–300ms. Keep section reveals below 600ms.
- Avoid robotic linear motion and indiscriminate use of default easing.
- Motion must not delay input, navigation, form submission, or access to important information.

### 2. Easing and spring physics

- For CSS transitions, prefer natural deceleration curves such as:
  - `cubic-bezier(0.22, 1, 0.36, 1)`
  - `cubic-bezier(0.16, 1, 0.3, 1)`
- For Motion/Framer Motion interactions, prefer springs where the library is already part of the project and justified:
  - Snappy controls: `type: "spring", stiffness: 400, damping: 30`
  - Modals, drawers, and layout shifts: `type: "spring", stiffness: 260, damping: 28`
- Do not add an animation dependency solely to implement a minor hover or press state. Use CSS when it is sufficient.

### 3. Micro-interactions and tactile feedback

- Buttons may use a subtle press response equivalent to `scale(0.97)`, with a quick transition around 120ms, provided it does not impair touch feedback or readability.
- Hover states should be restrained: subtle opacity changes, a small upward lift (around 2px), or an underline reveal.
- Never make hover the only way to discover or operate a control; touch and keyboard users must receive equivalent functionality.
- Stagger related entrance animations by roughly 40–70ms only when it improves comprehension. Avoid delaying content that users need immediately.

### 4. Scroll and cinematic polish

- Animate only compositor-friendly properties such as `transform` and `opacity` for routine UI motion.
- Do not animate layout dimensions or positional properties such as `width`, `height`, `top`, `left`, or `margin` for decorative effects.
- Scroll reveals should be subtle (roughly 16–24px upward travel), trigger once, and never hide essential content when JavaScript or animation fails.
- Respect `prefers-reduced-motion: reduce`: remove spatial transforms and nonessential movement, shorten or disable transitions, and retain clear state changes.
- Avoid layout shift, scroll hijacking, parallax that harms usability, and motion that causes discomfort.

---

## Part 3: Implementation and Self-Critique Checklist

Before finalizing frontend work, verify:

1. **Human craft:** Does the design serve the actual Care Associate content and task, rather than looking like a generic template?
2. **Hierarchy:** Are typography, whitespace, alignment, and content grouping intentional?
3. **Restraint:** Are borders, shadows, backgrounds, gradients, and accent colors used selectively?
4. **Motion:** Are animations purposeful, interruptible, short, and based on transform/opacity with considered easing?
5. **Accessibility:** Do keyboard, touch, screen-reader, contrast, focus, and reduced-motion behaviors work?
6. **Copy:** Is the language concrete and accurate, with healthcare scope and legal/safety information preserved?
7. **Responsive behavior:** Does the layout work without horizontal overflow or clipped content at supported viewport widths?
8. **Robustness:** Does essential content remain available if motion or JavaScript fails?

Do not declare a design-system pass based on source inspection alone. Validate the actual rendered UI at mobile, tablet, and desktop widths, run the project's verification scripts and production build, and review browser screenshots before calling the work complete.
---

## PART 4: NEXT.JS + GSAP TECHNICAL RULES
*(Inspired by Official GreenSock gsap-skills & gsap-nextjs)*

### 1. Mandatory Next.js & React Setup
* **Client Directive:** Every component using GSAP MUST include `'use client';` at the top of the file.
* **Use `useGSAP()` Hook Only:** Never use `useEffect` or `useLayoutEffect` for GSAP animations. Always import and use `useGSAP` from `@gsap/react` with a container `scope` ref for automatic React StrictMode cleanup:
  ```tsx
  const container = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    // All gsap.to / gsap.from / ScrollTrigger code here
  }, { scope: container });
  ```
* **Plugin Registration:** Register plugins once outside the component (`gsap.registerPlugin(ScrollTrigger)`). Note: All GSAP plugins (including SplitText, ScrollSmoother, DrawSVG) are 100% free in the standard `gsap` package.

### 2. GSAP Animation & ScrollTrigger Standards
* **No Flash of Unstyled Content (FOUC):** When using `gsap.from()`, set initial hidden states via CSS (`opacity: 0`) or `gsap.set()` before animating, or use `autoAlpha: 0` instead of `opacity: 0` so hidden elements aren't clickable.
* **ScrollTrigger Hygiene:**
  * Always attach `ScrollTrigger` to a parent timeline or scoped ref.
  * For scrubbed animations (`scrub: 1`), always set `ease: "none"` so scroll tracking feels 1:1 and natural.
  * Never animate the trigger element itself on the Y-axis if it shifts trigger start/end positions.
* **Responsive Animations:** Always wrap breakpoint-specific animations inside `gsap.matchMedia()` so mobile devices don't get heavy desktop parallax/pinning effects.
* **Performance:** Use `gsap.quickTo()` for high-frequency mouse-follow or magnetic button effects instead of creating new tweens on every `mousemove` event.
