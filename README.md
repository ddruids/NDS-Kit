# NDS Kit

Give this kit to an AI coding agent and it can redesign or build websites with the [Nigerian Design System](https://www.design.gov.ng) (NDS).

The kit tells the agent:
- which NDS component to use for each job
- which tokens to use for colour, type and spacing
- the design and accessibility rules every page must follow
- how to check its own work before it finishes

It runs on the free, open-source NDS packages from npm. You don't need Figma, a paid plan or Code Connect.

> **Unofficial.** This kit is not made or endorsed by NITDA or the NDS team. NDS itself is published under the MIT licence by the Nigerian Design System contributors.

## What's inside

| File | What it's for |
| --- | --- |
| [`SKILL.md`](SKILL.md) | Start here. The redesign workflow and setup. Agents read this first. |
| [`references/components.md`](references/components.md) | Which component to use for each job, with React props and HTML template names. |
| [`references/tokens.md`](references/tokens.md) | Colour, type, spacing, layout and radius tokens, and when to use each. |
| [`references/rules.md`](references/rules.md) | Design and accessibility rules, and the checklist agents run before finishing. |
| [`references/html.md`](references/html.md) | How to use NDS on sites that don't use React: the stylesheet, templates, icons, and the behaviour you have to add. |
| [`examples/service-page.tsx`](examples/service-page.tsx) | A complete service page in React: header, breadcrumb, form with validation, footer. |
| [`examples/service-page.html`](examples/service-page.html) | The same page as plain HTML, with a working mobile menu. Open it in a browser. |

## How an agent uses it

1. **Captures the site.** It lists every heading, paragraph, link, form field and image, so no content is lost.
2. **Maps content to components.** For example, a navigation bar becomes Header, and a signup form becomes Text input, Radio and Button.
3. **Builds with the kit.** It uses React with `@nigerian-design-system/react`, or plain HTML with the NDS stylesheet and templates.
4. **Checks its work.** It runs the NDS checklist at 375, 768 and 1,280px and with the keyboard only, then reports what it changed.

## Install

### Claude Code

Clone the repo into your skills folder:

```bash
# For every project
git clone https://github.com/ddruids/NDS-Kit ~/.claude/skills/nigerian-design-system

# Or for one project
git clone https://github.com/ddruids/NDS-Kit .claude/skills/nigerian-design-system
```

Claude loads the kit whenever you ask for NDS work.

### Claude app

Zip the repo and upload it as a custom skill in Claude's settings.

### Cursor, Codex, Copilot, Windsurf and other agents

Add the repo to your project (as a folder or a git submodule). Then add this line to the agent's instructions file, such as `AGENTS.md`, `.cursor/rules` or `.github/copilot-instructions.md`:

```md
For any UI work, follow nds-kit/SKILL.md and the reference files it links to.
```

### Any chat assistant

Paste `SKILL.md` into the chat, then paste the reference files it asks for.

## Example prompts

- "Redesign https://example.org with the Nigerian Design System. Keep all the content."
- "Rebuild our contact page with NDS components in React."
- "Turn this form into an NDS form with proper error messages."
- "Audit this page against the NDS rules and fix what fails."

## Official marks

The coat of arms, the Official banner and ReportGov mark a site as a Nigerian government service. The coat of arms is also protected by the Flags and Coat of Arms Act.

The kit tells agents to use these marks only on government sites. On every other site, agents use the organisation's own logo. Keep that rule if you change the kit.

## Figma library

The same components and tokens are also in a Figma library, free on Figma Community: https://www.figma.com/community/file/1711848965376680472

Each component's description lists its React component and props, so designers and agents reading the file see the code to use.

## Keeping it current

The npm packages are the source of truth. This kit was written against these versions:

| Package | Version |
| --- | --- |
| `@nigerian-design-system/react` | 1.1.0 |
| `@nigerian-design-system/styles` | 1.2.0 |
| `@nigerian-design-system/tokens` | 1.2.0 |
| `@nigerian-design-system/templates` | 1.2.0 |

When a new major version ships, check the component props and template names in `references/components.md` against the package.

### Known kit issues

- **`ContactBlock` (React 1.1.0):** it joins several phone numbers with a comma and no space. The HTML template has the space.
- **`Header` (React 1.1.0):** it has no side padding of its own, so wrap it in `.nds-container`.
- **Mobile menu:** sub-menus in `navigationItems` flatten into a single list. The kit doesn't yet build drill-down panels from data.

## Licence

MIT, the same as NDS. See [LICENSE](LICENSE). The licence covers this kit only; the coat of arms and other official marks keep their own legal protection.
