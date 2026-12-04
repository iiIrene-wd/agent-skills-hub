# Contributing Agent Skills

Suggest a skill that solves a specific, repeatable task. Include its upstream URL, purpose, supported agent, dependencies, license and the evidence behind any testing claim.

For a directory entry, use an original, concrete summary. Avoid affiliate parameters, unsupported performance claims, copied screenshots and duplicate destinations. A discovered entry is not automatically a tested recommendation.

For a bundled skill, include the complete folder, required notices and a pinned upstream commit. Update `data/sources.lock.json` with SHA-256 hashes for all upstream files. Do not silently modify upstream instructions. Describe changes separately and preserve applicable notices.

Do not submit credentials, account exports, private runtime instructions, personal files, generated caches or downloaded dependency trees. Add a clear license to any original code or skill you contribute.

Before proposing a change, run:

```sh
node scripts/verify.mjs
```

That check validates structure and integrity. It does not execute third-party skills or prove their behavior in an agent. If you tested a skill, state the environment, sample task, observed result and limitations.
