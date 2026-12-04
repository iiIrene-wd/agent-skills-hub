# Agent Skills Workflow Examples

These are suggested sequences for your own agent. They are not automated pipelines and have not been executed as part of this release.

## Agent Skills for a website design and test workflow

1. **Input:** an existing web project, audience, required sections, content and references.
2. **Design:** invoke `frontend-design`; agree on a visual direction and implement within the project's stack.
3. **Handoff:** save the implementation and record how to start the local app.
4. **Test:** start the app, then use `webapp-testing` on its actual local URL. If working on Playwright test code, add `playwright-best-practices` for test structure.
5. **Check:** request screenshots or test evidence, narrow and wide layouts, keyboard interaction and a list of unresolved issues. Publication remains a separate action.

Example handoff:

```text
The implemented page is in the current project. The local server is running
at the URL printed in the terminal. Use webapp-testing to check the three
product cards and contact link at narrow and wide widths. Report the exact
URL and viewport tested, observed failures and any checks you cannot run.
Do not modify content or deploy the app.
```

## Agent Skills for a report and presentation workflow

1. **Input:** a verified fact sheet, reporting period, audience and source documents.
2. **Draft:** use `internal-comms` to make a status update. Mark missing facts instead of inventing metrics.
3. **Handoff:** approve the text and explicitly list which facts and numbers are locked.
4. **Format:** use `docx` for a written report or `pptx` for a slide deck. `theme-factory` can provide a visual theme; it does not establish the factual content.
5. **Check:** open or render the deliverable, inspect layout, and reconcile every number with the fact sheet.

## Agent Skills for a generative art and motion workflow

1. **Input:** an original art direction, intended format and allowed assets.
2. **Explore:** use `algorithmic-art` for a p5.js experiment; save the chosen parameters and seed.
3. **Handoff:** state the chosen visual, dimensions and motion idea.
4. **Animate:** use `slack-gif-creator` if a small GIF is suitable. A p5.js scene is not automatically a GIF input; identify how frames will be exported first.
5. **Check:** inspect the animation loop, dimensions, file size and readability in its intended destination.

## Agent Skills for creating a reusable skill

1. **Input:** three representative tasks, your desired output and common mistakes.
2. **Create:** use `skill-creator` to draft a narrowly scoped method and examples.
3. **Handoff:** preserve the draft and test it against the same tasks.
4. **Evaluate:** compare observed results with a baseline and the stated criteria. Record failures as well as successes.
5. **Share:** remove private data, verify dependencies and preserve any third-party licenses before publishing.
