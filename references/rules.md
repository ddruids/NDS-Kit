# NDS rules and final checklist

These come from design.gov.ng and the NDS packages. NDS pages must meet **WCAG 2.2 Level AA**.

## Official marks

- The coat of arms is protected by the Flags and Coat of Arms Act. Use it only on Nigerian government sites, and only the official artwork. NDS asks teams to check with the NDS team before using the arms anywhere new. Never redraw, recolour, stretch or animate it.
- In the masthead, the coat of arms is always the full colour version.
- The coat of arms, the Official banner, ReportGov and the "Federal Ministry of" prefix all say "this is a government service". Don't put them on any other site. For other sites, follow "Before you start" in `SKILL.md`.
- Don't invent an organisation's logo or seal. Use the organisation's own files, or leave a clearly marked placeholder and tell the user.

## Layout

- Design for mobile first (375px), then tablet (768px) and desktop (1,280px).
- Content sits inside `.nds-container`, never wider than 1,200px.
- Space sections with `--nds-layout-section-gap` and groups with `--nds-layout-block-gap`. Don't invent spacing values.
- One `Header` and one `Footer` per page. One `h1` per page, and headings in order with no skipped levels.
- Keep pages square-edged and flat: no extra rounding, no shadows, no gradients.

## Actions

- One primary button per page. In a group, only one primary. In dialogs, secondary and tertiary only.
- Button labels start with a verb and say what happens ("Send application"). Links say where they go.
- Use a link to go somewhere and a button to do something.
- Prefer an enabled button with an error message on submit over a disabled button, so people can see what to fix.

## Forms

- Every field has a visible label. Placeholders never replace labels or hints.
- Mark optional fields "(optional)". Ask only for what the service needs.
- Choose the control by the number of options: radios for fewer than 7, a select for about 7 to 15, a combo box for longer lists.
- Validate on submit. Then show `ErrorSummary` just above the submit button, move focus to it, and show each field's error message in place of its hint.
- Error messages say what's wrong and how to fix it, in plain words: "Enter a date of birth in the past", not "Invalid input".
- Keep what people typed when a submit fails.
- Set `autocomplete` and the right `type` on personal data fields.
- Phone numbers use the phone text input with the +234 prefix.

## Feedback

- Problems in a form: `Alert` or `ErrorSummary`. Feedback after an action: `Toast`. A notice for the whole site: site-wide `Banner`. A decision that needs an answer: `Modal`.
- Never use colour alone. Pair status colours with an icon and words.

## Accessibility

- Every interactive element works with the keyboard and shows the NDS focus ring. Don't remove or restyle `:focus-visible`.
- Targets are at least 24×24px (WCAG 2.5.8). NDS controls are 32px or more; on mobile, navigation and pagination rows are 44–48px.
- Text contrast is at least 4.5:1, control borders at least 3:1. The tokens already meet this; custom colours probably won't.
- Images have alt text that describes their purpose; decorative images have `alt=""`.
- Icon-only buttons have an `aria-label` that names the action.
- Videos have captions.
- Respect `prefers-reduced-motion`.

## Writing

- Plain English. Short sentences. Say "you".
- Sentence case for headings, labels and buttons.
- Don't add marketing copy, invented statistics or invented contact details. If the site doesn't provide something, leave it out or mark a placeholder for the user to fill in.

## Before you finish

Check every page against this list and report anything that fails.

- [ ] Every piece of content from the original page is present, or its removal is listed in your summary.
- [ ] No hard-coded colours, sizes or spacing: everything custom uses `var(--nds-*)`.
- [ ] No `nds-*` class has been restyled.
- [ ] Official marks appear only on government sites.
- [ ] One `h1`, headings in order, one primary button per page.
- [ ] Layout works at 375px, 768px and 1,280px with no horizontal scroll (except data tables).
- [ ] Every control can be reached and used with Tab, Shift+Tab, Enter and Space, with a visible focus ring.
- [ ] Every form field has a label; errors show the summary and inline messages.
- [ ] All images have suitable alt text.
- [ ] Inter is loaded, or you've told the user it isn't.
