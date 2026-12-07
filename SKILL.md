---
name: nigerian-design-system
description: Redesign or build websites with the Nigerian Design System (NDS), the design system behind design.gov.ng. Use it when asked to restyle, rebuild or redesign a site or page "with NDS", "with the Nigerian Design System" or "like design.gov.ng". Also use it for any new UI built on the @nigerian-design-system packages. It covers the redesign workflow, tokens, the component catalogue for React and plain HTML, and the rules every page must pass.
---

# Nigerian Design System (NDS)

NDS is an open source (MIT) design system for Nigerian public services. It ships as npm packages:

| Package | What it gives you |
| --- | --- |
| `@nigerian-design-system/styles` | One stylesheet, `nds.css`, with tokens, base typography and every component's CSS. Always needed. |
| `@nigerian-design-system/react` | React 18/19 components that render the exact NDS markup. Use this for React projects. |
| `@nigerian-design-system/templates` | The canonical HTML for every component, with comments explaining each rule. Use this for any non-React site. |
| `@nigerian-design-system/tokens` | Token values only (CSS, SCSS, JS, JSON, PHP). Use this when you can't use the stylesheet. |

Never invent components, colours, spacing or type sizes. If NDS has a component for the job, use it. If it doesn't, compose from NDS components and tokens, and say what you composed.

## Before you start: is this a government site?

The coat of arms, the Lockup, the Official banner and the ReportGov button mark a site as an official Nigerian government service. Using them on other sites misleads people, and the coat of arms is protected by the Flags and Coat of Arms Act.

- **Government site** (ministry, agency, state or federal service): use them as specified.
- **Any other site**: don't use the coat of arms, the Official banner, ReportGov or the "Federal Ministry of" prefix. Every Lockup type except `government-service` includes the coat of arms, so in the Header use `organisation={{ type: 'government-service', logoSrc, logoAlt, name }}`, which shows only the site's own logo. In the Footer, set `organisation.logoSrc` to the site's own logo. Everything else in NDS is fine to use.

If you can't tell, ask the user before adding any official marks.

## Redesign workflow

Follow these steps in order. Don't skip the inventory: most bad redesigns lose content.

1. **Capture the current site.** Open each page you're redesigning. Record its URL, page title, every heading, all body copy, every link and button with its destination, every form field with its label and validation, images with alt text, and the navigation and footer links. Save this as `content-inventory.md`.
2. **Choose the stack.** React project: use `@nigerian-design-system/react`. Anything else (static HTML, PHP, WordPress, Django, Rails templates): use `nds.css` plus the HTML from `@nigerian-design-system/templates`. See `references/html.md`.
3. **Map content to components.** For each block in the inventory, pick the NDS component using `references/components.md`. Write the mapping down as a table before building, like `Hero search box → SearchField`.
4. **Lay out the page.** Mobile first, at 375px, then tablet (768px) and desktop (1280px). Wrap content in `.nds-container` (1,200px max with grid margins). Use layout tokens for gaps: `--nds-layout-section-gap` between sections and `--nds-layout-block-gap` inside them. See `references/tokens.md`.
5. **Build.** Use components first. Write custom CSS only for page layout (grid, stacking, gaps), and only with `var(--nds-*)` tokens. Never restyle `nds-*` classes.
6. **Keep the content.** Carry over every piece of real content from the inventory. Rewrite copy only where it breaks an NDS rule, such as vague button labels or errors that don't say how to fix them, and list each rewrite in your summary.
7. **Check.** Run the checklist in `references/rules.md` on every page, at all three widths, with the keyboard only.
8. **Report.** List the pages rebuilt, the component mapping, the copy you changed, anything with no NDS equivalent and how you handled it, and anything you couldn't verify.

## Setup

React:

```bash
npm install @nigerian-design-system/react @nigerian-design-system/styles
```

```tsx
// Entry file, once, before your own CSS
import '@nigerian-design-system/styles';
```

Plain HTML (no build step):

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@nigerian-design-system/styles@1.2.0/dist/nds.css" />
```

The stylesheet doesn't load a font. NDS uses **Inter** only: Regular 400, Medium 500 and Semi Bold 600, plus Bold 700 for the Lockup. Self-host it or load it from a font service. Without it, pages fall back to the system font and won't match design.gov.ng.

## Reference files

Read the one you need; don't load them all up front.

- `references/components.md`: every component, when to use it, React import and key props, HTML template name.
- `references/tokens.md`: colour, spacing, type, radius, layout and motion tokens, and when to use each.
- `references/rules.md`: the design and accessibility rules, and the checklist to run before you finish.
- `references/html.md`: using NDS without React.
- `examples/service-page.tsx`: a full service page in React (header, breadcrumb, form with validation, footer).

## Source of truth

The npm packages are the source of truth. If this skill disagrees with the installed package's types or templates, follow the package. Docs: https://www.design.gov.ng
