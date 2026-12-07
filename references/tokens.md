# NDS tokens

Every token is a CSS custom property defined by `@nigerian-design-system/styles` (and `@nigerian-design-system/tokens`). Use them in any CSS you write: `var(--nds-…)`. Never hard-code a colour, size or spacing value that has a token.

Pick tokens by **role**, not by value. `--nds-color-text-secondary` and `--nds-color-text-muted` have the same value today, but they mean different things and can change separately.

Layout and type tokens change at the breakpoints automatically (mobile from 0, tablet from 768px, desktop from 1,280px). You don't need media queries to resize them.

## Colour

Light theme only. Contrast ratios are against `surface-canvas`.

### Text
| Token | Use for |
| --- | --- |
| `--nds-color-text-primary` | Headings, body text and icons (17.6:1). |
| `--nds-color-text-secondary` | Descriptions, hints, form labels and supporting text (6.6:1). |
| `--nds-color-text-muted` | Captions, timestamps and placeholders (6.6:1). |
| `--nds-color-text-disabled` | Text on disabled controls only. Not for anything people need to read. |
| `--nds-color-text-white` | Text and icons on solid fills, like a primary button. |
| `--nds-color-text-link` | Inline links (Naija Green, 5.8:1). |

### Surfaces
| Token | Use for |
| --- | --- |
| `--nds-color-surface-canvas` | The page background (#FDFDFD, the system white). |
| `--nds-color-surface-subtle` | Panels, and hover or selected table rows. |
| `--nds-color-surface-muted` | Table header rows, and to separate sections that sit next to each other. |
| `--nds-color-surface-container` | Containers that need a defined edge without a border. |

### Borders
| Token | Use for |
| --- | --- |
| `--nds-color-border-divider` | Lines inside components: table rows, list items, menu sections. |
| `--nds-color-border-subtle` | Quiet containers and separators between layout blocks. |
| `--nds-color-border-default` | The outer edge of cards, tables and tiles. Decorative. |
| `--nds-color-border-strong` | Outlines of form fields and controls (meets 3:1). |
| `--nds-color-border-dark` | Active field border and high-contrast edges. |
| `--nds-color-border-focus` | Keyboard focus ring. The stylesheet already applies it on `:focus-visible`. |

### Actions
`--nds-color-action-{primary|secondary|tertiary}-{default|hover|pressed|disabled|text|border|subtle}`

Colours for things people press. Use the `Button` and `Link` components rather than these colours wherever you can. Primary is Naija Green (#007345).

### Status
`--nds-color-status-{info|success|warning|error}-{surface|bg|border}`

- `surface`: solid colour for strips, icons, error text and borders.
- `bg`: panel background.
- `border`: panel outline.

Always pair a status colour with an icon and words. Colour alone never carries meaning.

### Static
`--nds-color-static-{naija-green|naija-red|naija-yellow|white|black}`. National colours for brand moments, never for body text. Naija yellow needs dark text on it.

### Brand
`--nds-color-brand-{50…950}`. The brand scale behind the action colours. You'll rarely need it directly.

## Typography

One typeface, Inter, with Regular (400), Medium (500) and Semi Bold (600). Bold (700) is only for the Lockup. The stylesheet falls back to the system font stack when Inter isn't loaded; load Inter to match design.gov.ng.

`h1`–`h4` and `body` are already styled by `nds.css`. For anything else, use a type style's four tokens together:

```css
.lead {
  font-size: var(--nds-typography-body-large-size);
  line-height: var(--nds-typography-body-large-line-height);
  letter-spacing: var(--nds-typography-body-large-letter-spacing);
  font-weight: var(--nds-typography-body-large-weight);
}
```

Pattern: `--nds-typography-{style}-{size|line-height|letter-spacing|weight}`.

| Style | Size (mobile → desktop) | Use for |
| --- | --- | --- |
| `display-large` | 36 → 72px | Hero headline, one per page. Campaign and landing pages only. |
| `display-medium` | 32 → 60px | Campaign headline. |
| `display-small` | 28 → 48px | Section opener on campaign pages. |
| `headline-large` | 26 → 40px | Page title (`h1`). |
| `headline-medium` | 24 → 32px | Section heading (`h2`). |
| `headline-small` | 22 → 28px | Sub-section heading (`h3`). |
| `title-large` | 20 → 24px | Card titles (`h4`). |
| `title-medium` | 18 → 20px | Small card titles. |
| `title-small` | 18px | Group headings, legends, list titles. |
| `body-large` | 18px | Lead paragraphs. |
| `body-medium` | 16px | Default body text and form values. |
| `body-small` | 14px | Hints and supporting text. |
| `body-{large|medium|small}-emphasized` | as above | Emphasised text. `body-small-emphasized` is for error messages. |
| `label-{large|medium|small}` | 16 / 14 / 12px | Buttons, links, tags, navigation. `-regular` and `-emphasized` variants exist. |
| `utility-caption` | 12px | Captions and timestamps. The smallest text size. |
| `utility-overline` | 12px | Eyebrows above headings. Set in uppercase. |

Service pages rarely need display styles. Start page titles at `headline-large`.

## Spacing

`--nds-spacing-{step}`. 8px base.

| Token | Value | Use for |
| --- | --- | --- |
| `spacing-0` | 0 | Flush edges and resets. |
| `spacing-025` | 2px | Optical nudges only. |
| `spacing-050` | 4px | Tight gaps, such as icon to label or label to hint. |
| `spacing-075` | 6px | Optical padding only. |
| `spacing-100` | 8px | Small gaps between related items. |
| `spacing-150` | 12px | Field side padding, list row gaps, between options. |
| `spacing-200` | 16px | Default component padding and gap. |
| `spacing-250` | 20px | Comfortable control padding. |
| `spacing-300` | 24px | Card internals and stacked fields. |
| `spacing-400` | 32px | Gaps between groups inside a component, and between form fields. |
| `spacing-500` | 40px | Control height, large separations inside a component. |
| `spacing-600` | 48px | Feature blocks within a section. |
| `spacing-800` | 64px | Large feature spacing. |
| `spacing-1000` | 80px | Hero and campaign separation. |

## Layout and grid

These change by breakpoint (mobile / tablet / desktop).

| Token | Values | Use for |
| --- | --- | --- |
| `--nds-layout-section-gap` | 48 / 64 / 96px | Vertical space between page sections. |
| `--nds-layout-block-gap` | 24 / 32 / 48px | Space between groups inside a section. |
| `--nds-layout-card-padding` | 16 / 24 / 24px | Inside cards, panels and modals. |
| `--nds-layout-nav-height` | 56 / 64 / 72px | Top navigation bar height. |
| `--nds-grid-columns` | 4 / 8 / 12 | Column count. |
| `--nds-grid-gutter` | 16 / 24 / 24px | Space between columns. |
| `--nds-grid-margin` | 16 / 32 / 64px | Page side margin. |
| `--nds-grid-container-max` | 1,200px | Content never goes wider; it centres beyond this. |
| `--nds-breakpoint-tablet` | 768px | Tablet starts here. |
| `--nds-breakpoint-desktop` | 1,280px | Desktop starts here. |

Use the `.nds-container` class for the page content wrapper: it applies the max width and side margins. A basic page grid:

```css
.page-grid {
  display: grid;
  grid-template-columns: repeat(var(--nds-grid-columns), minmax(0, 1fr));
  gap: var(--nds-grid-gutter);
}
```

Design mobile first. Many people use NDS services on low-cost Android phones.

## Radius

| Token | Value | Use for |
| --- | --- | --- |
| `--nds-radius-025` | 2px | Hairline rounding: small close buttons, focus outlines on links. |
| `--nds-radius-050` | 4px | Buttons, fields, badges, alerts, cards, tables. The default. |
| `--nds-radius-100` | 8px | Modals, menus, the calendar, file upload zones, media. |
| `--nds-radius-200` | 16px | Large containers; rounds radios and toggle tracks fully. |

NDS is square-edged. Don't add rounder corners or pill shapes.

## Borders, icons and motion

| Token | Value | Use for |
| --- | --- | --- |
| `--nds-border-width-thin` | 1px | Default borders and dividers. |
| `--nds-border-width-thick` | 2px | Emphasis, such as an active field. Show state by changing width, never opacity. |
| `--nds-size-icon-sm` | 16px | Icons next to 14px text. |
| `--nds-size-icon-md` | 20px | The default icon size. |
| `--nds-motion-duration-fast` | 120ms | Hover and focus changes. |
| `--nds-motion-duration-normal` | 200ms | Standard colour and border transitions. |
| `--nds-motion-duration-slow` | 320ms | Larger movements, like panels opening. |

Turn off motion under `prefers-reduced-motion: reduce`.

## Shadows

NDS is flat. Only the Toast has a shadow, and it's built into the component. Don't add shadows to cards, buttons or sections.
