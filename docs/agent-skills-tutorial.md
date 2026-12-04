# How to Install and Use Agent Skills from GitHub

This tutorial takes you from a downloaded ZIP to a first, inspectable result. It uses the `frontend-design` folder bundled in this repository. You do not need to install the entire collection.

## What an Agent Skill contains

Open `skills/frontend-design/`. The `SKILL.md` file describes when the skill applies and how the agent should approach the work. Other skills may include scripts, reference documents, templates or assets. Keep those files together when copying a skill.

The [Agent Skills specification](https://agentskills.io/specification) defines the folder and frontmatter format. A skill provides task instructions; its host agent still needs access to the tools used to complete the task.

## Prepare your first Agent Skills project

You need an installed, signed-in agent client and a folder you can edit. This walkthrough uses Claude Code; complete its [official setup guide](https://code.claude.com/docs/en/quickstart) first if necessary. Account access and any provider charges are separate from this repository.

Choose a disposable demo project for your first attempt. An existing small HTML project works well. Put a copy of any reference assets into it, using filenames you can recognize. Do not start by granting a new skill access to a production deployment or a folder of credentials.

Before continuing, you should know:

- Which project folder the agent will open.
- Which single skill you will install.
- What small result you want to inspect.

## Download an Agent Skill from this GitHub repository

1. Return to this repository's main page.
2. Select the green **Code** button, then **Download ZIP**.
3. Extract the archive. Open the extracted folder, not the ZIP preview.
4. Find `skills/frontend-design/SKILL.md`.
5. Read that file and `LICENSE.txt`. For this example, notice that the skill addresses visual choices rather than supplying a complete application framework.

These are GitHub's normal [source archive download steps](https://docs.github.com/en/repositories/working-with-files/using-files/downloading-source-code-archives). The current `main` archive can change; use a specific repository commit when you need a reproducible copy. The bundled upstream revisions are recorded in [sources.lock.json](../data/sources.lock.json).

## Install an Agent Skill in Claude Code

Inside your demo project, create the folders `.claude` and then `skills`. Copy the **whole** `frontend-design` folder from this collection into that location.

The final layout must look like this:

```text
your-demo-project/
  .claude/
    skills/
      frontend-design/
        SKILL.md
        LICENSE.txt
  index.html
```

If your copy becomes `.claude/skills/frontend-design/frontend-design/SKILL.md`, remove the extra nesting. If you only copy `SKILL.md` from a different skill, its scripts or references may be missing.

On Windows, the optional installer performs this copy. From the extracted collection directory, run:

```powershell
./scripts/install-skill.ps1 -Skill frontend-design -ProjectPath 'C:/Projects/skills-demo'
```

Replace the example with your existing project directory. The installer prints the destination, does not overwrite an existing skill, and does not change your shell execution policy. If local policy blocks the script, use the manual copy steps instead.

Claude Code supports project-local skills under `.claude/skills/` and explicit invocation with `/skill-name`. If an already-open session does not discover the new folder, reopen the project session. See the [current Claude Code skill documentation](https://code.claude.com/docs/en/skills) for client-specific behavior.

## Run your first Agent Skill with a clear prompt

Open the demo project in Claude Code. Check that its working directory is your demo project rather than the collection repository. Then send:

```text
/frontend-design

Build a one-page landing page for a fictional independent ceramics studio.
Audience: people buying a small handmade gift.
Use the existing HTML project; do not add a framework.
The page needs a headline, a short studio story, three product cards,
and a contact link. Use warm ivory, ink text, and one muted green accent.
Use clearly labeled placeholder products and prices, with no fake reviews.
Keep the layout responsive and provide visible keyboard focus states.
Before editing, explain the visual direction and the files you will change.
After editing, explain how I can preview the page locally.
Do not deploy or publish anything.
```

This is an example task, not a recorded output. A useful response should connect its design choices to the brief, work within the existing project and explain how to inspect the result. If the agent merely says that the skill is installed, ask it to perform the concrete task.

## Check the result of an Agent Skill

Open the generated page using the preview method appropriate to your project. Inspect it at a narrow and a wide window width. Read the copy, tab through the interactive elements, and check that required content is present. If the client cannot run the page, ask it to state what remains unverified.

Compare the result against the original brief:

| Check | What to look for |
| --- | --- |
| Required sections | Headline, story, three products and contact link are present |
| Honest content | Products and prices are clearly examples; no fabricated testimonials |
| Visual coherence | Typography, spacing and colors follow one direction |
| Responsive behavior | Cards and navigation fit the narrow layout |
| Interaction | Focus is visible and links have meaningful destinations |
| Scope | No unexpected framework, deployment or remote write |

When giving feedback, describe the observable issue. For example: “At a narrow width the third card is clipped. Keep the visual direction and fix the horizontal overflow.” This gives the next iteration a concrete target.

## Install Agent Skills in another AI agent

Do not assume another client reads `.claude/skills/`. Open that client's official skill documentation, identify its supported project directory, and copy the selected complete folder there. Some clients accept the portable format while differing in explicit commands, available tools and environment variables.

For example, [VS Code's Agent Skills documentation](https://code.visualstudio.com/docs/agent-customization/agent-skills) describes project discovery through `.agents/skills/`. Follow its current instructions to check discovery and invocation. This collection does not install an agent client or promise identical behavior across clients.

## Choose Agent Skills from the external directory

The [directory](agent-skills-directory.md) contains both direct GitHub links and external discovery pages. Open an entry, locate its actual upstream repository and identify the folder containing `SKILL.md`. Read the original installation guide: a repository might be a plugin, CLI, MCP server or multi-skill package rather than a directly copyable folder.

Before installing, answer these questions:

1. Does the skill address a task I actually need?
2. Which client and tools does it require?
3. Does it invoke commands, read files or contact services?
4. Can I test it on a disposable sample?
5. Which license applies to the files I want to copy or redistribute?

A directory listing is not evidence that a package has been audited or works in your environment. Some services require API keys, subscriptions or separate runtimes.

## Combine Agent Skills with explicit handoffs

Begin with two complementary skills, not hundreds. For a webpage, first produce a design and implementation; then start the app and use a testing skill. For a report, first lock the facts, then draft the text, then create the document, then inspect the rendered file.

Pass the actual artifact and constraints to the next step. “Test the implemented contact form in the running local app; report the URL tested, expected behavior and observed result” is more actionable than “make it perfect.” See [workflow examples](agent-skill-workflows.md).

## Troubleshoot common Agent Skills installation problems

| Symptom | What to check |
| --- | --- |
| The agent does not discover the skill | Correct client directory, project opened, exact `SKILL.md` filename and folder nesting |
| The file is named `SKILL.md.txt` | Show file extensions in your file manager and fix the filename |
| The wrong same-named skill runs | Look for duplicate personal, project or plugin installations in the client's documentation |
| A script or reference is missing | Copy the full original folder, then compare it with the source |
| A package command is missing | Read the chosen skill's prerequisites; install dependencies deliberately in the right environment |
| The skill assumes a hosted path | Adapt the environment or use a compatible client; copying instructions does not create that filesystem |
| A service asks for an API key | The skill is not the service; follow the provider setup and keep secrets out of Git |
| Output does not follow the brief | Invoke the skill explicitly, narrow the task and supply concrete references |
| A linked repository has changed | Check its current instructions or use a pinned, reviewed revision |
| You want to uninstall | Remove only the skill folder you installed, leaving other project files intact |

## Share Agent Skills while preserving their licenses

Keep the complete license and notice files when redistributing bundled folders. This repository's root MIT license covers its original documentation and helper code; it does not replace the licenses of third-party skills or fonts. External links retain the terms of their own repositories.

For the exact included revisions and file hashes, use [sources.lock.json](../data/sources.lock.json). For license locations and attribution, use [third-party notices](../THIRD_PARTY_NOTICES.md).
