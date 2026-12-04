# Agent Skills Hub

Practical Agent Skills for design, documents, development and everyday work. Download a complete skill folder, understand its requirements, and try it on a small task before adding it to your workflow.

[中文说明](README.zh-CN.md) · [Start the tutorial](docs/agent-skills-tutorial.md) · [Browse the directory](docs/agent-skills-directory.md) · [Sources and licenses](THIRD_PARTY_NOTICES.md)

## Find an Agent Skill for your task

This first edition contains **24 downloadable skill folders** and a **1,347-entry external resource directory**. The directory covers 90 source categories; 754 entries link directly to GitHub and the remaining entries use external discovery pages. Directory entries are not all individual, installable skills.

New: [the AGNT upstream review](docs/agnt-skill-source-review.md) adds content, SEO and HTML-presentation workflows, with explicit source and license checks.

- **New to Agent Skills?** Follow the [step-by-step installation tutorial](docs/agent-skills-tutorial.md).
- **Want files you can download here?** Choose one of the folders below.
- **Looking for SEO, marketing, video, database or a specific framework?** Search the [external directory](docs/agent-skills-directory.md) with `Ctrl+F` or `Cmd+F`.
- **Managing a large collection?** See [discovery and management tools](docs/skill-resources.md).

Bundled files have been checked for complete copying, license inclusion and file integrity. They have **not** been executed in an AI agent as part of this release. External directory entries are an imported reference snapshot, not individually verified recommendations.

## Downloadable Agent Skills

### Design and creative Agent Skills

| Skill folder | What it helps with | Prepare first |
| --- | --- | --- |
| [frontend-design](skills/frontend-design) | Visual direction, typography and intentional interface design | A page brief, existing project and reference examples |
| [algorithmic-art](skills/algorithmic-art) | Generative visual experiments using p5.js | An art direction and a browser-based preview environment |
| [canvas-design](skills/canvas-design) | Static poster and visual design in PNG or PDF | Copy, dimensions and required assets; check the bundled rendering instructions |
| [theme-factory](skills/theme-factory) | Applying a coherent visual theme to an artifact | The artifact and a preferred theme or mood |
| [slack-gif-creator](skills/slack-gif-creator) | Small animated GIFs with size constraints | An animation idea and the required Python packages |
| [frontend-slides](skills/frontend-slides) | HTML slide decks and visual exploration | A presentation brief; inspect optional conversion and export tools |
| [web-artifacts-builder](skills/web-artifacts-builder) | Building interactive web artifacts | A feature brief and the JavaScript tools requested by the skill |

### Document and communication Agent Skills

| Skill folder | What it helps with | Prepare first |
| --- | --- | --- |
| [docx](skills/docx) | Creating and editing Word documents and templates | A source document or structured brief; inspect conversion dependencies |
| [pdf](skills/pdf) | PDF extraction, creation, forms and file operations | A PDF or source content; scanned pages may require OCR tools |
| [pptx](skills/pptx) | Creating and editing presentation decks | An audience, slide brief and source assets; inspect rendering dependencies |
| [xlsx](skills/xlsx) | Spreadsheet cleaning, formulas and formatting | Sample data and a clear output specification |
| [internal-comms](skills/internal-comms) | Status updates, newsletters and internal reports | Verified facts, audience and the desired format |

### Marketing and content Agent Skills

| Skill folder | What it helps with | Prepare first |
| --- | --- | --- |
| [marketing-context](skills/marketing-context) | Product positioning and audience context | Verified product facts |
| [content-strategy](skills/content-strategy) | Topic clusters and editorial planning | Audience and search evidence |
| [content-production](skills/content-production) | Research, drafting and content checks | Sources, brief and optional Python tools |
| [seo-audit](skills/seo-audit) | Technical and on-page SEO review | A scoped site or page audit |
| [brand-guidelines](skills/brand-guidelines) | Brand identity and asset consistency | Your own brand specifications |
| [local-seo-manager](skills/local-seo-manager) | Local business facts and SEO planning | Accurate business information |
| [programmatic-seo](skills/programmatic-seo) | Data-driven page and URL planning | Useful data and distinct page value |

### Development and skill-building Agent Skills

| Skill folder | What it helps with | Prepare first |
| --- | --- | --- |
| [mcp-builder](skills/mcp-builder) | Designing integrations through MCP servers | API documentation, target language and an integration scope |
| [skill-creator](skills/skill-creator) | Developing and evaluating reusable skills | A repeatable task and representative examples |
| [verification-before-completion](skills/verification-before-completion) | Evidence before completion claims | A task-specific verification command |
| [webapp-testing](skills/webapp-testing) | Browser testing of local applications | A running app and the required Playwright environment |
| [playwright-best-practices](skills/playwright-best-practices) | Playwright test structure, reliability and debugging | A test project, failing test or testing objective |

The folders retain their upstream instructions and supporting files. Some assume a Claude-specific environment or external system tools. Inspect the selected `SKILL.md` before installing; format compatibility does not guarantee identical behavior in every agent.

## Install an Agent Skill from GitHub

1. Select **Code → Download ZIP** on this repository, then extract it.
2. Open `skills/` and choose **one** folder, such as `frontend-design`.
3. Read its `SKILL.md` and license; copy the **whole folder**, including supporting files.
4. For a project in Claude Code, place it at `.claude/skills/frontend-design/SKILL.md`.
5. Open that project in Claude Code and ask it to use `/frontend-design` on a small, concrete task.

The optional [PowerShell installer](scripts/install-skill.ps1) performs that project-local copy for Claude Code. It refuses to overwrite an existing skill. It does not install Python packages, Node packages, browser binaries, paid services or API credentials.

See the [full tutorial](docs/agent-skills-tutorial.md) for exact folder layouts, example prompts and troubleshooting. Client behavior follows the [Claude Code documentation](https://code.claude.com/docs/en/skills); the portable format is described by the [Agent Skills specification](https://agentskills.io/specification).

## Combine Agent Skills into a workflow

Use a small sequence with explicit handoffs: brief → design direction → implementation → verification. For example, use `frontend-design` to shape an interface, implement it in your project, then use `webapp-testing` to inspect the running result. A test skill cannot validate an app that has not been built and started.

[Workflow examples](docs/agent-skill-workflows.md) include inputs, handoff artifacts and checks. They describe suggested processes, not an automatic agent orchestration system.

## Agent Skills sources and reuse

This is a community collection with curated documentation and redistributed upstream packages. Bundled skills retain their own licenses and notices. The directory's license does not apply to every repository it links to.

Read [third-party notices](THIRD_PARTY_NOTICES.md), [pinned sources](docs/sources.md) and [contributing guidance](CONTRIBUTING.md). Machine-readable records are available in [catalog.json](data/catalog.json) and [sources.lock.json](data/sources.lock.json).

Snapshot date: **4 December 2026**. No private VibePaper runtime skills, local personal skills, account exports or credentials are included.
