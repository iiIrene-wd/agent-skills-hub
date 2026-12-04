import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import assert from 'node:assert/strict';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const hash = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');
const lock = JSON.parse(read('data/sources.lock.json'));
const catalog = JSON.parse(read('data/catalog.json'));
const summary = JSON.parse(read('data/summary.json'));
const names = new Set();
let checkedFiles = 0;

function safePath(base, relative) {
  const resolved = path.resolve(base, relative);
  assert(resolved.startsWith(base + path.sep), `Path outside folder: ${relative}`);
  return resolved;
}

for (const skill of lock.skills) {
  assert(/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(skill.name));
  assert(!names.has(skill.name), `Duplicate skill: ${skill.name}`);
  names.add(skill.name);
  assert(/^[a-f0-9]{40}$/.test(skill.commit), `Unpinned source: ${skill.name}`);
  assert(new URL(skill.repository).hostname === 'github.com');
  const folder = safePath(path.join(root, 'skills'), skill.name);
  const content = fs.readFileSync(path.join(folder, 'SKILL.md'), 'utf8');
  assert(content.startsWith('---'), `Missing frontmatter: ${skill.name}`);
  const declaredName = content.match(/^name:\s*(.+)\s*$/m)?.[1].trim().replace(/^(["'])(.*)\1$/, '$2');
  assert.equal(declaredName, skill.name, `Name mismatch: ${skill.name}`);
  assert(/^description:\s*\S/m.test(content), `Missing description: ${skill.name}`);
  const trackedPaths = new Set();
  for (const file of [...skill.files, ...(skill.addedFiles ?? [])]) {
    assert(!trackedPaths.has(file.path), `Duplicate source file: ${skill.name}/${file.path}`);
    trackedPaths.add(file.path);
    const target = safePath(folder, file.path);
    const bytes = fs.readFileSync(target);
    assert.equal(hash(bytes), file.sha256, `Changed source file: ${skill.name}/${file.path}`);
    if (file.gitBlobSha) {
      const blobSha = crypto.createHash('sha1').update(Buffer.concat([Buffer.from(`blob ${bytes.length}\0`), bytes])).digest('hex');
      assert.equal(blobSha, file.gitBlobSha, `Upstream Git blob mismatch: ${skill.name}/${file.path}`);
    }
    if (file.bytes !== undefined) assert.equal(bytes.length, file.bytes);
    checkedFiles += 1;
  }
  const checkTree = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      assert(!entry.isSymbolicLink(), `Unexpected symlink: ${entry.name}`);
      const target = path.join(dir, entry.name);
      if (entry.isDirectory()) checkTree(target);
      else assert(trackedPaths.has(path.relative(folder, target).split(path.sep).join('/')), `Unrecorded source file: ${target}`);
    }
  };
  checkTree(folder);
  assert([...trackedPaths].some(file => /^LICENSE(\.|$)/i.test(file)), `Missing license: ${skill.name}`);
}
assert.equal(fs.readdirSync(path.join(root, 'skills')).length, names.size);
assert.equal(summary.bundledSkills, names.size);
assert.equal(summary.directoryEntries, catalog.entries.length);
assert.equal(new Set(catalog.entries.map(entry => entry.url)).size, catalog.entries.length);
assert.equal(summary.directoryCategories, new Set(catalog.entries.map(entry => entry.category)).size);
assert.equal(summary.directGitHubEntries, catalog.entries.filter(entry => new URL(entry.url).hostname === 'github.com').length);
const reviewFile = path.join(root, 'data/agnt-source-review.json');
if (fs.existsSync(reviewFile)) {
  const review = JSON.parse(fs.readFileSync(reviewFile, 'utf8'));
  assert.equal(review.summary.articleTopics, summary.agntReviewedTopics);
  assert.equal(review.repositories.length, summary.agntReviewedRepositories);
  assert.equal(new Set(review.repositories.map(repo => repo.repository.toLowerCase())).size, review.repositories.length);
  assert.equal(review.repositories.filter(repo => repo.catalogAction === 'new repository URL added').length, review.summary.newRepositoryLinks);
  assert.equal(review.repositories.reduce((count, repo) => count + repo.bundledSkillsAdded.length, 0), review.summary.bundledSkillsAdded);
  for (const repo of review.repositories) {
    assert(catalog.entries.some(entry => entry.url.toLowerCase() === repo.url.toLowerCase()), `Missing reviewed repository: ${repo.repository}`);
    for (const name of repo.bundledSkillsAdded) assert(names.has(name), `Missing reviewed package: ${name}`);
  }
}
for (const entry of catalog.entries) {
  assert(['https:', 'http:'].includes(new URL(entry.url).protocol));
  assert(entry.name && entry.description && entry.category && entry.verification);
}

const originalDocs = ['README.md', 'README.zh-CN.md', 'CONTRIBUTING.md', 'THIRD_PARTY_NOTICES.md', 'CHANGELOG.md', ...fs.readdirSync(path.join(root, 'docs')).filter(file => file.endsWith('.md')).map(file => `docs/${file}`)];
let checkedLinks = 0;
for (const file of originalDocs) {
  const body = read(file);
  assert.equal((body.match(/^```/gm) ?? []).length % 2, 0, `Unclosed code block: ${file}`);
  for (const match of body.matchAll(/\]\(([^)]+)\)/g)) {
    const href = match[1];
    if (/^(https?:|#|mailto:)/.test(href)) continue;
    const relative = decodeURIComponent(href.split('#')[0]);
    const target = path.resolve(path.dirname(path.join(root, file)), relative);
    assert(target.startsWith(root + path.sep), `Link escapes collection: ${file}: ${href}`);
    assert(fs.existsSync(target), `Broken local link: ${file}: ${href}`);
    checkedLinks += 1;
  }
}
const license = read('licenses/voltagent-MIT.txt');
assert(license.includes('Copyright (c) 2025 VoltAgent'));
assert(license.includes('permission notice shall be included'));
console.log(`Verified ${names.size} skill folders, ${checkedFiles} file hashes, ${catalog.entries.length} unique directory entries and ${checkedLinks} local documentation links.`);
console.log('Third-party skills were not executed. External destinations were not bulk-tested.');
