#!/usr/bin/env node
// Repository checks. Run with `npm test`.
//
//  1. Every prompt has the required sections in order, a fenced prompt block,
//     and at least one tip.
//  2. Placeholders are well-formed: {{lower_snake_case}}.
//  3. No duplicate prompt titles across the whole library.
//  4. No broken relative links or anchors in any Markdown file.
//  5. Each template stack ships CLAUDE.md, AGENTS.md and GEMINI.md whose rules
//     (everything from the first "## " heading down) are identical.
//  6. prompts/README.md is up to date with the category files.
//  7. No agent instruction files at the repository root.
//
// Exit code 1 if any error is found. Warnings do not fail the run.
// SPDX-License-Identifier: MIT

import { existsSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { renderIndex, INDEX_FILE } from './build-index.mjs';
import {
  ROOT,
  SECTION,
  TEMPLATES_DIR,
  anchorsOf,
  annotateLines,
  categoryFiles,
  categorySlug,
  extractPromptBlock,
  parseCategory,
  read,
  walk,
} from './lib/markdown.mjs';

const errors = [];
const warnings = [];
const rel = (f) => relative(ROOT, f).split('\\').join('/');
const err = (file, line, msg) => errors.push(`${rel(file)}${line ? `:${line}` : ''}  ${msg}`);
const warn = (file, line, msg) => warnings.push(`${rel(file)}${line ? `:${line}` : ''}  ${msg}`);

const PLACEHOLDER = /^[a-z][a-z0-9_]*$/;
const REQUIRED_TEMPLATE_FILES = ['CLAUDE.md', 'AGENTS.md', 'GEMINI.md'];

function checkPlaceholders(file, text, baseLine) {
  const lines = text.split('\n');
  const found = new Set();
  lines.forEach((line, i) => {
    const n = baseLine + i;
    const stripped = line.replace(/\{\{([^{}]*)\}\}/g, (_, inner) => {
      if (!PLACEHOLDER.test(inner)) err(file, n, `malformed placeholder "{{${inner}}}" (use {{lower_snake_case}})`);
      else found.add(inner);
      return '';
    });
    if (stripped.includes('{{') || stripped.includes('}}')) err(file, n, 'unbalanced "{{" or "}}"');
  });
  return found;
}

// ---------------------------------------------------------------- prompts
const categoryReport = [];
const titles = new Map();
let placeholderTotal = 0;

for (const file of categoryFiles()) {
  const cat = parseCategory(file);
  if (!cat.title) err(file, 1, 'missing "# " category title');
  if (!cat.description) err(file, 1, 'missing intro paragraph under the title');
  if (cat.prompts.length === 0) err(file, 1, 'category has no prompts');

  for (const p of cat.prompts) {
    const key = p.title.toLowerCase().replace(/\s+/g, ' ');
    if (titles.has(key)) err(file, p.line, `duplicate prompt title "${p.title}" (also in ${titles.get(key)})`);
    else titles.set(key, `${rel(file)}:${p.line}`);

    const labels = p.lines.filter((l) => !l.inFence).map((l) => l.line.trim());
    const pos = (label) => labels.findIndex((l) => l.startsWith(label));
    const order = [SECTION.whenToUse, SECTION.prompt, SECTION.tips].map(pos);
    const names = ['When to use', 'Prompt', 'Tips and variations'];
    order.forEach((idx, i) => {
      if (idx === -1) err(file, p.line, `"${p.title}" is missing the ${names[i]} section`);
    });
    if (order.every((i) => i !== -1) && !(order[0] < order[1] && order[1] < order[2])) {
      err(file, p.line, `"${p.title}" sections must appear in order: When to use, Prompt, Tips and variations`);
    }

    const when = labels[order[0]] ?? '';
    if (order[0] !== -1 && when.replace(SECTION.whenToUse, '').trim().length < 20) {
      err(file, p.line, `"${p.title}" needs a real "When to use" sentence on the same line`);
    }

    const block = extractPromptBlock(p.lines);
    if (block && block.text === null) err(file, block.line, `"${p.title}": the Prompt label must be followed by a fenced code block`);
    if (block && block.text !== null) {
      if (block.text.trim().length < 80) err(file, block.line, `"${p.title}": prompt text is suspiciously short`);
      const found = checkPlaceholders(file, block.text, block.line + 1);
      placeholderTotal += found.size;
      if (found.size === 0) warn(file, p.line, `"${p.title}" has no {{placeholders}}; is it reusable as written?`);
    }

    if (order[2] !== -1) {
      const after = labels.slice(order[2] + 1);
      const nextLabel = after.findIndex((l) => /^\*\*[^*]+:\*\*/.test(l));
      const tipLines = (nextLabel === -1 ? after : after.slice(0, nextLabel)).filter((l) => /^[-*] /.test(l));
      if (tipLines.length === 0) err(file, p.line, `"${p.title}" needs at least one bullet under Tips and variations`);
    }
  }
  categoryReport.push([categorySlug(file), cat.prompts.length]);
}

// ---------------------------------------------------------------- templates
const templateReport = [];
if (existsSync(TEMPLATES_DIR)) {
  for (const name of readdirSync(TEMPLATES_DIR).sort()) {
    const dir = join(TEMPLATES_DIR, name);
    if (!statSync(dir).isDirectory()) continue;
    const missing = REQUIRED_TEMPLATE_FILES.filter((f) => !existsSync(join(dir, f)));
    missing.forEach((f) => err(dir, 0, `template stack "${name}" is missing ${f}`));
    const bodies = REQUIRED_TEMPLATE_FILES.filter((f) => existsSync(join(dir, f))).map((f) => {
      const text = read(join(dir, f));
      checkPlaceholders(join(dir, f), text, 1);
      const lines = text.split('\n').length;
      if (lines > 200) warn(join(dir, f), 0, `${lines} lines; instruction files work best when kept short (under ~200 lines)`);
      const start = text.search(/^## /m);
      if (start === -1) err(join(dir, f), 0, 'template has no "## " sections');
      return { f, body: start === -1 ? '' : text.slice(start) };
    });
    const ref = bodies[0];
    let inSync = true;
    for (const b of bodies.slice(1)) {
      if (b.body !== ref.body) {
        inSync = false;
        const a = ref.body.split('\n');
        const c = b.body.split('\n');
        const at = a.findIndex((l, i) => l !== c[i]);
        err(join(dir, b.f), 0, `rules differ from ${ref.f} (first difference near section line ${at + 1}); keep the shared sections identical`);
      }
    }
    templateReport.push([name, missing.length === 0 && inSync ? 'CLAUDE.md, AGENTS.md, GEMINI.md in sync' : 'PROBLEMS']);
  }
}

// ---------------------------------------------------------------- links
const mdFiles = walk(ROOT, (f) => f.endsWith('.md'));
const anchorCache = new Map();
const anchorsFor = (file) => {
  if (!anchorCache.has(file)) anchorCache.set(file, anchorsOf(read(file)));
  return anchorCache.get(file);
};
let linkCount = 0;

for (const file of mdFiles) {
  for (const { n, line, inFence } of annotateLines(read(file))) {
    if (inFence) continue;
    const prose = line.replace(/`[^`]*`/g, '');
    for (const m of prose.matchAll(/!?\[[^\]]*\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g)) {
      const target = m[1];
      if (/^(https?:|mailto:)/i.test(target)) continue;
      linkCount++;
      const [pathPart, anchor] = target.split('#');
      const targetFile = pathPart === '' ? file : resolve(dirname(file), decodeURIComponent(pathPart));
      if (!existsSync(targetFile)) {
        err(file, n, `broken link: ${target}`);
        continue;
      }
      if (anchor && targetFile.endsWith('.md') && !anchorsFor(targetFile).has(anchor)) {
        err(file, n, `broken anchor: ${target}`);
      }
    }
  }
}

// ---------------------------------------------------------------- index + root
if (!existsSync(INDEX_FILE) || read(INDEX_FILE) !== renderIndex()) {
  err(INDEX_FILE, 0, 'prompt index is out of date; run `npm run index`');
}
for (const f of REQUIRED_TEMPLATE_FILES) {
  if (existsSync(join(ROOT, f))) err(join(ROOT, f), 0, 'agent instruction files belong under templates/, not the repository root');
}

// The root README quotes prompt counts; keep them honest.
const readmeFile = join(ROOT, 'README.md');
if (existsSync(readmeFile)) {
  const readme = read(readmeFile);
  const totalPrompts = categoryReport.reduce((s, [, c]) => s + c, 0);
  for (const m of readme.matchAll(/prompts-(\d+)-|(\d+) prompts in (\d+) categories/g)) {
    const quoted = Number(m[1] ?? m[2]);
    if (quoted !== totalPrompts) err(readmeFile, 0, `README says ${quoted} prompts but the library has ${totalPrompts}`);
    if (m[3] && Number(m[3]) !== categoryReport.length) err(readmeFile, 0, `README says ${m[3]} categories but there are ${categoryReport.length}`);
  }
  for (const [slug, count] of categoryReport) {
    const row = readme.match(new RegExp(`\\]\\(prompts/${slug}\\.md\\) \\| (\\d+) \\|`));
    if (row && Number(row[1]) !== count) err(readmeFile, 0, `README lists ${row[1]} prompts for ${slug}, actual ${count}`);
  }
}

// ---------------------------------------------------------------- report
const pad = (label, value, width = 34) => `  ${label} ${'.'.repeat(Math.max(2, width - label.length))} ${value}`;
const total = categoryReport.reduce((s, [, c]) => s + c, 0);

console.log('ai-coding-prompts check');
console.log('=======================');
console.log('\nPrompts');
categoryReport.forEach(([name, count]) => console.log(pad(name, count)));
console.log(pad('TOTAL', `${total} prompts in ${categoryReport.length} categories (${placeholderTotal} placeholders)`));
console.log('\nTemplates');
templateReport.forEach(([name, status]) => console.log(pad(name, status)));
console.log('\nLinks');
console.log(pad('relative links checked', `${linkCount} in ${mdFiles.length} Markdown files`));

if (warnings.length) {
  console.log(`\nWarnings (${warnings.length})`);
  warnings.forEach((w) => console.log(`  ! ${w}`));
}
if (errors.length) {
  console.log(`\nErrors (${errors.length})`);
  errors.forEach((e) => console.log(`  x ${e}`));
}
console.log(`\nResult: ${errors.length} error(s), ${warnings.length} warning(s)`);
process.exit(errors.length ? 1 : 0);
