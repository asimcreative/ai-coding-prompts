#!/usr/bin/env node
// Regenerates prompts/README.md (the prompt index) from the category files.
// Usage: npm run index
// SPDX-License-Identifier: MIT

import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import { PROMPTS_DIR, anchorsOf, categoryFiles, categorySlug, parseCategory, read, slugify } from './lib/markdown.mjs';

export const INDEX_FILE = join(PROMPTS_DIR, 'README.md');

export function renderIndex() {
  const categories = categoryFiles().map(parseCategory);
  const total = categories.reduce((sum, c) => sum + c.prompts.length, 0);
  const out = [];

  out.push('# Prompt index');
  out.push('');
  out.push('<!-- This file is built by `npm run index`. Edit the category files instead. -->');
  out.push('');
  out.push(`${total} prompts in ${categories.length} categories. Every prompt has a *When to use* note, the prompt itself (placeholders look like \`{{this}}\`), and tips. See [How to use these prompts](../README.md#how-to-use-these-prompts) if you are new here.`);
  out.push('');
  out.push('| Category | Prompts | What it covers |');
  out.push('| --- | ---: | --- |');
  for (const c of categories) {
    const slug = categorySlug(c.file);
    out.push(`| [${c.title}](${slug}.md) | ${c.prompts.length} | ${c.description} |`);
  }
  out.push('');

  for (const c of categories) {
    const slug = categorySlug(c.file);
    const anchors = anchorsOf(read(c.file));
    out.push(`## ${c.title}`);
    out.push('');
    for (const p of c.prompts) {
      const anchor = slugify(p.title);
      // Fall back to the plain file link if the anchor is somehow ambiguous.
      const href = anchors.has(anchor) ? `${slug}.md#${anchor}` : `${slug}.md`;
      out.push(`- [${p.title}](${href})`);
    }
    out.push('');
  }
  return out.join('\n');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  writeFileSync(INDEX_FILE, renderIndex());
  console.log(`Wrote ${INDEX_FILE}`);
}
