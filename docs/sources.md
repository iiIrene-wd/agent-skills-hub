# Agent Skills Sources and Verification

Snapshot date: 4 December 2026. This page records exact sources so readers can distinguish a copied package from a directory link or a management tool.

## Pinned GitHub Agent Skills sources

| Repository | Revision | Use in this collection |
| --- | --- | --- |
| [VoltAgent/awesome-agent-skills](https://github.com/VoltAgent/awesome-agent-skills) | e299ea59dfc94372b4d779c1de4fe98424a27782 | Imported directory metadata |
| [anthropics/skills](https://github.com/anthropics/skills) | 6e83444ffacecd38b93d1be8381967de84a427f6 | Selected complete skill folders |
| [devohmycode/Skills-Atlas](https://github.com/devohmycode/Skills-Atlas) | 5b8b459d4190b8542a390970fb62c8472a1602c7 | Link and original resource summary only |
| [currents-dev/playwright-best-practices-skill](https://github.com/currents-dev/playwright-best-practices-skill) | 0b75b5835a87de1fdd202ba965f3bc5a27738fdf | Complete Playwright skill folder |
| [nahid-sparktales/agent-dispatcher](https://github.com/nahid-sparktales/agent-dispatcher) | 564c3f0e39d985a4388a4683dd491c919e968aa9 | Link and original resource summary only |
| [sowhan/skill-search](https://github.com/sowhan/skill-search) | 4dc853c7d74d6fab4ccc3b417ca4e8e83ff73b66 | Link and original resource summary only |

The directory import parses structured bold Markdown list entries and removes exact duplicate URLs. Its 1,311 entries are a subset of source page links, not a reproduction of an advertised skill count. Some entries lead to external discovery services rather than directly to GitHub.

## Agent Skills verification boundaries

- Bundled folders: checked the included license, SKILL.md frontmatter, complete file copy and SHA-256 equality against the downloaded upstream snapshot.
- Upstream instructions: preserved unchanged; no claim that every environment assumption is portable.
- Directory: checked parse structure, unique URLs and category counts; destinations were not individually installed or exercised.
- Resource tools: read repository descriptions and documentation; no product benchmarks, usage counts or security certification are claimed.
- Local personal skills, private platform instructions, account exports and community screenshots are excluded.

The exact bundled file inventory is in [sources.lock.json](../data/sources.lock.json). Licenses and copyrights are in [third-party notices](../THIRD_PARTY_NOTICES.md).

## Maintaining Agent Skills snapshots

When updating a package, inspect the new upstream revision and its license before copying. Keep its full folder and notices, record new hashes, and run node scripts/verify.mjs. Do not replace a pinned snapshot with dynamically downloaded instructions while describing it as fixed.

## Additional reviewed AI Agent Skills sources

See [the AGNT source review](agnt-skill-source-review.md) for all 45 repository checks and [the machine-readable record](../data/agnt-source-review.json) for their current license metadata. Nine new packages are pinned independently from the older snapshots:

| Included skill | Fixed source |
| --- | --- |
| content-production | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/content-production) |
| content-strategy | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/content-strategy) |
| marketing-context | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/marketing-context) |
| seo-audit | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/seo-audit) |
| brand-guidelines | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/brand-guidelines) |
| local-seo-manager | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/local-seo-manager) |
| programmatic-seo | [alirezarezvani/claude-skills @ 40b19f35dbeb989f87fae219f700cbc7af635a61](https://github.com/alirezarezvani/claude-skills/tree/40b19f35dbeb989f87fae219f700cbc7af635a61/marketing-skill/skills/programmatic-seo) |
| frontend-slides | [zarazhangrui/frontend-slides @ 9906a34d640d2111f724544cbc50f7f130569ae1](https://github.com/zarazhangrui/frontend-slides/tree/9906a34d640d2111f724544cbc50f7f130569ae1/plugins/frontend-slides/skills/frontend-slides) |
| verification-before-completion | [obra/superpowers @ 22f0b463e7a5e579904dd6211a520321035526f7](https://github.com/obra/superpowers/tree/22f0b463e7a5e579904dd6211a520321035526f7/skills/verification-before-completion) |

Original skill contents remain unchanged, including any client-specific assumptions and optional integration steps. The copied folder set includes all files reported by each pinned upstream Git tree; blob identities were checked before copying.
