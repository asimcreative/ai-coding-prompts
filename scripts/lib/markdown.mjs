// Small, dependency-free Markdown helpers used by check.mjs and build-index.mjs.
// SPDX-License-Identifier: MIT

import { readdirSync, readFileSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const PROMPTS_DIR = join(ROOT, 'prompts');
export const TEMPLATES_DIR = join(ROOT, 'templates');

// Display order for categories. Files not listed here are appended alphabetically.
export const CATEGORY_ORDER = [
  'ai-workflow',
  'code-review',
  'debugging',
  'testing',
  'refactoring',
  'laravel',
  'frontend',
  'wordpress-woocommerce',
  'shopify',
  'database',
  'devops',
  'documentation',
  'planning',
  'agency',
  'learning',
];

export const SECTION = {
  whenToUse: '**When to use:**',
  prompt: '**Prompt:**',
  tips: '**Tips and variations:**',
  goodOutput: '**Good output looks like:**',
};

export function read(file) {
  return readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
}

/** Recursively list files under dir, skipping dot-directories and node_modules. */
export function walk(dir, predicate = () => true) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name === 'node_modules' || name.startsWith('.')) continue;
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full, predicate));
    else if (predicate(full)) out.push(full);
  }
  return out.sort();
}

/**
 * Split markdown into lines annotated with whether each line is inside a fenced
 * code block. Handles ``` and ~~~ fences of any length (a fence closes only on
 * the same character with at least the same length).
 */
export function annotateLines(text) {
  const lines = text.split('\n');
  let fence = null; // { char, len }
  return lines.map((line, i) => {
    const m = line.match(/^ {0,3}(`{3,}|~{3,})(.*)$/);
    if (m) {
      const char = m[1][0];
      const len = m[1].length;
      if (!fence) {
        fence = { char, len, info: m[2].trim() };
        return { n: i + 1, line, inFence: true, fenceOpen: fence.info };
      }
      if (char === fence.char && len >= fence.len && m[2].trim() === '') {
        fence = null;
        return { n: i + 1, line, inFence: true, fenceClose: true };
      }
    }
    return { n: i + 1, line, inFence: fence !== null };
  });
}

/** GitHub-style heading slug (without duplicate suffixes). */
export function slugify(heading) {
  return heading
    .trim()
    .toLowerCase()
    .replace(/<[^>]*>/g, '')
    .replace(/[^\p{L}\p{N}\s_-]/gu, '')
    .replace(/\s/g, '-');
}

/** All heading anchors in a markdown document, with GitHub duplicate suffixes. */
export function anchorsOf(text) {
  const seen = new Map();
  const anchors = new Set();
  for (const { line, inFence } of annotateLines(text)) {
    if (inFence) continue;
    const m = line.match(/^#{1,6}\s+(.+?)\s*#*\s*$/);
    if (!m) continue;
    const base = slugify(m[1]);
    const count = seen.get(base) ?? 0;
    anchors.add(count === 0 ? base : `${base}-${count}`);
    seen.set(base, count + 1);
  }
  return anchors;
}

/** Parse one prompts/<category>.md file into its title, description and prompts. */
export function parseCategory(file) {
  const text = read(file);
  const lines = annotateLines(text);
  const category = { file, title: null, description: '', prompts: [] };
  let current = null;
  let collectingDescription = false;

  for (const entry of lines) {
    const { line, inFence } = entry;
    if (!inFence && /^# /.test(line) && !category.title) {
      category.title = line.slice(2).trim();
      collectingDescription = true;
      continue;
    }
    if (!inFence && /^## /.test(line)) {
      collectingDescription = false;
      current = { title: line.slice(3).trim(), line: entry.n, lines: [] };
      category.prompts.push(current);
      continue;
    }
    if (collectingDescription) {
      if (line.trim() === '' && category.description) collectingDescription = false;
      else if (line.trim() !== '') category.description += (category.description ? ' ' : '') + line.trim();
    }
    if (current) current.lines.push(entry);
  }
  return category;
}

/** Extract the fenced block that follows the **Prompt:** label in a prompt section. */
export function extractPromptBlock(promptLines) {
  const idx = promptLines.findIndex((l) => !l.inFence && l.line.trim() === SECTION.prompt);
  if (idx === -1) return null;
  let i = idx + 1;
  while (i < promptLines.length && promptLines[i].line.trim() === '') i++;
  if (i >= promptLines.length || promptLines[i].fenceOpen === undefined) return { text: null, line: promptLines[idx].n };
  const start = i;
  const body = [];
  for (i = start + 1; i < promptLines.length; i++) {
    if (promptLines[i].fenceClose) break;
    body.push(promptLines[i].line);
  }
  return { text: body.join('\n'), line: promptLines[start].n, info: promptLines[start].fenceOpen };
}

export function categorySlug(file) {
  return file.split(/[\\/]/).pop().replace(/\.md$/, '');
}

/** All category files in display order. */
export function categoryFiles() {
  const files = walk(PROMPTS_DIR, (f) => f.endsWith('.md') && !/README\.md$/i.test(f));
  const order = (f) => {
    const i = CATEGORY_ORDER.indexOf(categorySlug(f));
    return i === -1 ? CATEGORY_ORDER.length : i;
  };
  return files.sort((a, b) => order(a) - order(b) || a.localeCompare(b));
}
