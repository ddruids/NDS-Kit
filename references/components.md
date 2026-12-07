# NDS component catalogue

Every component below is exported from `@nigerian-design-system/react` and has a template of the same name in `@nigerian-design-system/templates` (for example, `TextInput` is `text-input.html`). Props listed are the ones you'll use most. Check the package's TypeScript types for the full list.

Each one renders standard `nds-*` markup styled by `@nigerian-design-system/styles`. Don't add your own classes to change how they look.

## Pick a component

| You need | Use |
| --- | --- |
| Site masthead with logo and main navigation | `Header` |
| Organisation identity (logo + name) on its own | `Lockup` |
| Site footer | `Footer` |
| Where am I in the site | `Breadcrumb` |
| An action (submit, save, start) | `Button` |
| Go to another page | `Link` (or `Button` with `href` for a call to action) |
| Short status label, filter chip or count | `Badge` |
| Message about the page or a task | `Alert` |
| Message about the whole site | `Banner` (`site-wide`) |
| "This is an official government site" | `Banner` (`official`), government sites only |
| Brief confirmation after an action | `Toast` |
| Decision that blocks the page | `Modal` |
| Cookie consent | `CookieBanner` |
| Single-line text, email, phone, number | `TextInput` |
| Several lines of text | `Textarea` |
| Pick one from fewer than 7 options | `RadioGroup` + `Radio` |
| Pick one from about 7 to 15 options | `Select` |
| Pick one from a long list, with typing to filter | `ComboBox` |
| Pick any number of options | `CheckboxGroup` + `Checkbox` |
| Setting that applies immediately | `Toggle` |
| Date of birth or a known date | `DateInput` (`typed`) |
| Date near today, like an appointment | `DateInput` (`picker`) |
| Several related text fields under one question (like a name or address) | `InputGroup` |
| Upload a document | `FileUpload` |
| Site search | `SearchField` |
| List of problems after a form fails validation | `ErrorSummary` |
| Progress through a multi-step form | `Stepper` |
| Linked summary of a page, service or article | `Card` |
| Show-and-hide sections, like FAQs | `Accordion` |
| Switch between related views of the same thing | `Tabs` |
| Tabular data | `DataTable` (see note) |
| Move between pages of results | `Pagination` |
| Headline numbers | `KeyFigures` |
| Contact details (email, phone, addresses, hours) | `ContactBlock` |
| Choose a language | `LanguageSwitcher` |
| Video | `VideoEmbed` |

## Page chrome

### Header
Site masthead. One per page. It has no side padding of its own: wrap it in `<div className="nds-container">` so it lines up with the page content.
- React: `<Header device organisation navigationItems showSearch showReportGov />`
- `device`: `'desktop' | 'mobile'`. NDS doesn't set the switch width; use the desktop breakpoint (1,280px) unless the navigation fits on one line at smaller widths.
- `organisation`: `{ type, name, href, logoSrc, logoAlt }`. Types: `ministry` (pass only the part after "Federal Ministry of"), `agency`, `logo-with-name`, `seal-name`, `government-service`. For non-government sites, use `government-service` with the site's own logo: it's the only type without the coat of arms.
- `navigationItems`: `{ label, href, current, subMenu: { type: 'list' | 'rich', heading, links } }[]`. Mark the current section with `current: true`.
- `showReportGov`: government sites only. Keep it outside the menu, and never next to a submit button.
- `mobileMenu`: `'drill-down'` (default) or `'dropdown'`.
- `loading`: shows skeletons while navigation loads.

### Lockup
Organisation identity linking to the home page. Normally rendered by `Header`; use it alone only in custom layouts.
- React: `<Lockup type name homeLabel href size />`
- `homeLabel` is the link's accessible name, such as "Corporate Affairs Commission home".

### Footer
Site footer. One per page.
- React: `<Footer layout size data />`
- `layout`: `'columns'` (default, up to 4 link groups), `'split'` (about text beside link columns), `'compact'` (identity and legal only), `'two-tone'`.
- `size`: `'lg' | 'xl' | '2xl'` caps the inner width. Use `'xl'` to line up with a 1,280px layout.
- `data`: `{ organisation: { name, href, logoSrc, namePrefix }, groups: [{ heading, links }], contact, social: [{ platform, href, label }], legal: [{ type: 'link' | 'cookie-settings', label, href }], copyright }`. `legal` and `copyright` are required.
- Up to 4 groups of up to 6 links. Nothing collapses on mobile.

### Breadcrumb
- React: `<Breadcrumb items={[{ label, href }]} current="Page title" />`
- Only for sites more than two levels deep. Not on the home page, and not in step-by-step forms (use a back link).
- Don't link the current page. Use `collapsed` with `collapsedHiddenItems` when the trail has more than 4 steps or would wrap. Use `mobileParent` to show only the parent link on mobile.

### Banner
- React: `<Banner type="site-wide" message linkHref linkText />` or `<Banner type="official" />`
- Site-wide: one message, up to 90 characters on mobile, optional link. Not sticky; never takes focus.
- Official: government sites only. Can't be dismissed.

### LanguageSwitcher
- React: `<LanguageSwitcher current="en" languages={[{ name: 'English', lang: 'en', href }]} />`
- Write each language name in that language ("Hausa", "Yorùbá", "Igbo").

## Actions and navigation

### Button
- React: `<Button variant size icon href fullWidth>Label</Button>`
- `variant`: `'primary'` (the main action; one per page), `'secondary'`, `'tertiary'` (low emphasis, like Cancel), `'outline'`, `'special'` (ReportGov only).
- `size`: `'md'` (default, 40px) or `'sm'` (32px).
- `href` renders a link styled as a button. Use it for calls to action that go to another page.
- `icon` is always trailing. Icon-only buttons need `iconOnly` and an `aria-label` that names the action.
- Avoid disabled buttons. Let people press the button and explain what's missing.
- In dialogs, use secondary and tertiary buttons only.
- Labels start with a verb and say what happens: "Send application", "Apply for a passport". Not "Submit" or "Continue" on their own, and never "Click here" or "OK".

### Link
- React: `<Link href size standalone>Check your application status</Link>`
- Always underlined. `standalone` for a link on its own line.
- Link text must make sense out of context. Never "here" or "read more".

### Pagination
- React: `<Pagination currentPage totalPages type hrefTemplate="/results?page={n}" />`
- `type`: `'numbered'`, `'prev-next'` (for sequences like articles) or `'table'` (with rows-per-page).

### Tabs
- React: `<Tabs idPrefix label variant tabs={[{ label, content }]} />`
- 2 to 5 tabs. Use `'more'` when tabs don't fit on mobile. `'stacked'` shows every panel in order (used for print and when JavaScript is off).
- Don't use tabs for steps in a process; use `Stepper`.

### Stepper
- React: `<Stepper layout label steps />`
- `layout`: `'inline'`, `'stacked'`, `'vertical'` or `'compact'` (progress bar for mobile).

## Forms

Every field takes `id`, `name`, `label`, `hint`, `errorMessage` and `optional`. Rules for all of them:
- Mark optional fields with `optional` (shows "(optional)"). Required fields show a red `*`.
- Put help in `hint`, never in a placeholder.
- An error message replaces the hint. Say what's wrong and how to fix it: "Enter your email address in the right format, like name@example.com".
- After a failed submit, show `ErrorSummary` just above the submit button, move focus to it, and link each error to its field.

### TextInput
- React: `<TextInput id name label type hint errorMessage optional autoComplete />`
- `fieldType`: `'text'` (default), `'phone'` (adds a +234 prefix) or `'search'`.
- Set `type` and `autoComplete` to match the data (`email`, `tel`, `given-name`).

### Textarea
- React: `<Textarea id name label hint maxLength />`. With `maxLength`, the hint becomes a live character count.

### Select
- React: `<Select id name label>{options}</Select>` with native `<option>` children. For about 7 to 15 options, like State. For two or three options, use radios.
- `SelectDropdown` is a custom list (`options={[{ value, label }]}`) when you can't use a native select.

### ComboBox
- React: `<ComboBox id label listboxId options />`. For long lists like states or LGAs. Filtering behaviour is yours to wire up.

### Checkbox and CheckboxGroup
- React: `<CheckboxGroup legend hint errorMessage><Checkbox id name value label /></CheckboxGroup>`
- One error message for the whole group.

### Radio and RadioGroup
- React: `<RadioGroup legend><Radio id name value label /></RadioGroup>`
- Use for fewer than 7 options, so people can see them all. 7 or more, use `Select`. More than one answer allowed, use checkboxes.

### Toggle
- React: `<Toggle label on onChange />`. Only for settings that apply immediately. Inside a form that's submitted, use a checkbox.

### DateInput
- React: `<DateInput mode="typed" legend hint="For example, 27 3 2007" fieldId hintId />`
- `typed` for dates people know (date of birth). `picker` for dates near today.

### InputGroup
- React: `<InputGroup legend hint>{TextInputs}</InputGroup>`. Related fields under one question, like first and last name.

### FileUpload
- React: `<FileUpload label inputId name hint hintId accept />`. Say accepted file types and the size limit in the hint.

### SearchField
- React: `<SearchField id name label action method />`. The button is named "Search"; the clear button "Clear search".

### ErrorSummary
- React: `<ErrorSummary errors={[{ href: '#email', text: 'Enter your email address' }]} />`
- Title defaults to "There is a problem". Each error's text matches the message on the field.

## Content and feedback

### Alert
- React: `<Alert status title message />`
- `status`: `'info' | 'success' | 'warning' | 'error'`. `layout="compact"` for tight spaces.
- About this page or task. For the whole site, use `Banner`.

### Toast
- React: `<Toast state title message onClose />`. Top right.
- Use for feedback on something people just did, a neutral update, or an action that failed and can be tried again.
- Don't use for form problems (use `Alert` or `ErrorSummary`), site-wide notices (use `Banner`) or anything people must read or act on.

### Modal
- React: `<Modal type body footerActions titleRow />`
- `type="alert"` for messages with no actions.
- Use for a decision that needs an answer, a notice people must see, or short terms people must read before they continue.
- Don't use for feedback after an action (use `Toast`), marketing or surveys, long forms or scrolling content. Never open a modal from a modal.

### CookieBanner
- React: `<CookieBanner privacyHref onAccept onReject />`. Accept and Reject are equally easy to choose.

### Card
- React: `<Card href title body caption imageSrc imageAlt imageRatio direction size />`
- With `href` the whole card is one link. Without it, pass `actions`.
- `direction`: `'vertical'` or `'horizontal'`. `size`: `'small'` or `'large'`.

### Accordion
- React: `<Accordion title content triggerId panelId headingLevel />`. One item per component; stack several in a `div.nds-accordion-group`.
- Use for content people need only some of, like FAQs. Don't hide content everyone needs.

### DataTable
- React: `<DataTable caption captionId variant rows />`
- **Note:** the React `rows` type is fixed to a sample shape (office, state, applications, approved, averageWait). For any other columns, write the markup from `data-table.html` yourself (`table.nds-data-table` with a caption, `th scope="col"` headers and `th scope="row"` first cells).
- Always caption the table. Right-align numbers.

### KeyFigures
- React: `<KeyFigures items source />`. `items` is `<li class="nds-key-figures__item">` markup; see `key-figures.html`. Always give a source.

### ContactBlock
- React: `<ContactBlock heading type contact={{ email, phones, addresses, openingHours }} />`
- `type`: `'full'`, `'compact'` or `'multi-phone'`. More than 3 offices: link to a table instead.

### VideoEmbed
- React: `<VideoEmbed title description posterUrl videoSrc captionsSrc />`. Always provide captions.

### Badge
- React: `<Badge label variant type />`
- `variant`: `'neutral' | 'info' | 'success' | 'warning' | 'error'`. `type`: `'standard' | 'dismissible' | 'numeric'`.
- Dismissible badges need `removeLabel`, like "Remove Lagos filter".

## Icons

Exported as React components: `ArrowLeft`, `ArrowRight`, `Calendar`, `Caret`, `Check`, `Clock`, `Close`, `ErrorIcon`, `Exclamation`, `ExternalLink`, `FileIcon`, `Globe`, `Mail`, `MapPin`, `Minus`, `Phone`, `Plus`, `Search`, `ShieldCheck`, `SortBoth`, `SortDesc`, and the social icons `SocialFacebook`, `SocialInstagram`, `SocialLinkedIn`, `SocialX`, `SocialYouTube`.

NDS icons are Phosphor (regular weight). If you need one NDS doesn't export, use the same icon from Phosphor at 16px or 20px. Icons are decorative (`aria-hidden`) unless they're the only content of a control, which then needs an `aria-label`.

## Not in the React kit

`faq`, `map-embed`, `meet-the-leadership` and `person-card` exist only as HTML templates. Use their markup directly.
