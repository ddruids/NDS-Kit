# Using NDS without React

For static sites, PHP, WordPress themes, Django, Rails or any other server-rendered HTML. You need the stylesheet, Inter, the icon sprite, and the markup from the templates package.

## 1. Load the stylesheet and font

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@nigerian-design-system/styles@1.2.0/dist/nds.css" />
```

Or install `@nigerian-design-system/styles` and serve `dist/nds.css` yourself. Pin the version.

Load Inter (400, 500, 600 and 700). Self-hosting is best; a font service works for prototypes.

## 2. Get the markup from the templates

Each component's HTML lives in `@nigerian-design-system/templates/<name>.html`, for example:

```
https://cdn.jsdelivr.net/npm/@nigerian-design-system/templates@1.2.0/text-input.html
```

How to read a template:

- The comment at the top lists the rules: variants, required ARIA, what's decorative, what needs JavaScript. Follow every one.
- `<!-- @example name -->` … `<!-- @end -->` wraps one variant. Copy the block you need.
- `{{placeholder}}` marks a value to fill in. Replace every one. Optional attribute placeholders such as `{{disabledAttr}}` become either the attribute or nothing.
- Some placeholders hold other components' HTML, such as `{{lockupHtml}}` in the header. Fill those from that component's template.

Don't change class names or remove elements. The CSS depends on the exact structure.

If you can run Node, the fastest way to get exact markup is to render the React components to HTML: `renderToStaticMarkup(<TextInput … />)` from `react-dom/server`. `examples/service-page.html` was made this way from `examples/service-page.tsx`.

## 3. Icons

Templates reference icons as `<use href="#nds-icon-search">`. Paste the sprite once, at the top of `<body>`:

```
https://cdn.jsdelivr.net/npm/@nigerian-design-system/icons@1.2.0/dist/sprite.svg
```

Available IDs: `arrow-left`, `arrow-right`, `calendar`, `caret`, `check`, `clock`, `close`, `copy`, `download`, `error`, `exclamation`, `external-link`, `file`, `globe`, `info`, `mail`, `map-pin`, `menu`, `minus-small`, `moon`, `phone`, `plus-small`, `search`, `shield-check`, `social-facebook`, `social-instagram`, `social-linkedin`, `social-x`, `social-youtube`, `sort-asc`, `sort-both`, `sort-desc`, `spinner`, `success`, `sun`, `upload`, `warning`. Prefix each with `nds-icon-`.

## 4. Page skeleton

```html
<body>
  <!-- icon sprite here -->
  <div class="nds-container">
    <!-- header.html: the header has no side padding of its own -->
  </div>
  <main class="nds-container">
    <!-- breadcrumb, h1, content -->
  </main>
  <!-- footer.html -->
</body>
```

The header markup is different on mobile and desktop (`nds-header--mobile` and `nds-header--desktop`). Either render the right one on the server, or include both and show one per breakpoint with a media query at 1,280px, as `examples/service-page.html` does.

## 5. Behaviour you have to add

The stylesheet handles appearance only. These components need JavaScript. Each template's top comment says what to toggle.

| Component | What to wire up |
| --- | --- |
| Header (mobile) | The Menu button opens a menu panel. `examples/service-page.html` has a working script that matches the React kit. |
| Header (desktop sub-menus) | Toggle `aria-expanded` and the sub-menu's `hidden`. |
| Accordion | Toggle `aria-expanded` on the trigger and `hidden` on the panel. |
| Tabs | Render the stacked layout from the server. The script adds `nds-tabs--enhanced`, hides every panel except the open one, and handles `aria-selected`, roving `tabindex` and the Left, Right, Home and End keys. |
| Breadcrumb (collapsed) | The "…" button reveals hidden levels and moves focus to the first one. |
| Modal | Use the native `<dialog>` element with `showModal()`, and mark the page inert while it's open. |
| Toast, Banner, Badge (dismissible) | Remove the element on dismiss. |
| Cookie banner | Store the choice. The footer's "Cookie settings" button (`data-nds-cookie-settings`) reopens it. |
| Combo box, Select dropdown, Language switcher | Open and close the list, keyboard support, filtering. |
| Toggle | It's a `role="switch"` button: flip `aria-checked` and the visible On/Off text, save straight away, and announce the result in a live region. |
| Textarea | Live character count when there's a limit. |
| Forms | Validate on submit, then show the error summary and field errors as in the templates. |

Prefer native elements (`<select>`, `<details>`, `<dialog>`) when a template allows them: they work without JavaScript.

## 6. Custom CSS

Only for page layout. Use tokens:

```css
.page { padding-block: var(--nds-layout-block-gap) var(--nds-layout-section-gap); }
.page > * + * { margin-top: var(--nds-layout-block-gap); }
```

Never override `nds-*` classes.
