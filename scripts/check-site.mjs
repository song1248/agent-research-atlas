import { readdir, readFile } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { parse } from 'parse5';

const dist = 'dist';
const prefix = (process.env.PAGES_BASE ?? '/').replace(/\/$/, '');
const errors = [];
const pages = new Map();
const claims = new Map();
const noteIds = new Set();

function normalize(text) {
  return text.normalize('NFC').replace(/\s+/g, ' ').trim();
}

function walk(node, visit) {
  visit(node);
  for (const child of node.childNodes ?? []) walk(child, visit);
}

function renderedText(node) {
  let text = '';
  walk(node, (part) => {
    if (part.nodeName === '#text') text += part.value;
  });
  return normalize(text);
}

async function collect(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const filename = join(directory, entry.name);
    if (entry.isDirectory()) {
      await collect(filename);
    } else if (entry.name.endsWith('.html')) {
      const route = '/' + relative(dist, filename).replace(/index\.html$/, '');
      const noteId = /^\/notes\/([^/]+)\/$/.exec(route)?.[1];
      const ids = new Set();
      const urls = [];
      const evidenceClaims = new Set();
      const document = parse(await readFile(filename, 'utf8'));
      walk(document, (node) => {
        const attributes = Object.fromEntries((node.attrs ?? []).map(({ name, value }) => [name, value]));
        const { id, href, src } = attributes;
        if (id) {
          if (ids.has(id)) errors.push(`${route}: duplicate id #${id}`);
          ids.add(id);
          if (noteId && 'data-claim' in attributes) claims.set(`${noteId}#${id}`, renderedText(node));
        }
        if (href && ['a', 'link'].includes(node.tagName)) urls.push(href);
        if (src && ['img', 'script'].includes(node.tagName)) urls.push(src);
        if (attributes['data-claim-refs']) {
          for (const anchor of attributes['data-claim-refs'].split(' ')) evidenceClaims.add(anchor);
        }
      });
      if (noteId) {
        noteIds.add(noteId);
        for (const anchor of evidenceClaims) {
          if (!claims.has(`${noteId}#${anchor}`)) errors.push(`${route}: evidence points to missing claim #${anchor}`);
        }
        if (![...ids].some((id) => claims.has(`${noteId}#${id}`))) {
          errors.push(`${route}: no stable claim anchor`);
        }
      }
      pages.set(route, { ids, urls });
    }
  }
}

await collect(dist);
for (const [route, { urls }] of pages) {
  for (const href of urls) {
    const origin = 'https://local.test';
    const target = new URL(href, origin + prefix + route);
    if (target.origin !== origin) continue;
    if (prefix && !target.pathname.startsWith(prefix + '/')) {
      errors.push(`${route}: internal link escapes Pages base: ${href}`);
      continue;
    }
    const decodedPath = decodeURIComponent(target.pathname.slice(prefix.length));
    const anchor = decodeURIComponent(target.hash.slice(1));
    if (decodedPath.endsWith('/') || decodedPath.endsWith('.html')) {
      const page = pages.get(decodedPath);
      if (!page) errors.push(`${route}: missing page ${href}`);
      else if (anchor && !page.ids.has(anchor)) errors.push(`${route}: missing fragment ${href}`);
    } else {
      try {
        await readFile(join(dist, decodedPath));
      } catch {
        errors.push(`${route}: missing asset ${href}`);
      }
    }
  }
}

const relations = (await readFile('content/relations/links.jsonl', 'utf8'))
  .split(/\r?\n/).filter((line) => line.trim()).map((line) => JSON.parse(line));
for (const { source, target } of relations) {
  for (const { post, anchor, quote } of [source, target]) {
    const key = `${post}#${anchor}`;
    const rendered = claims.get(key);
    if (!rendered) errors.push(`${key}: missing rendered claim`);
    else if (rendered !== normalize(quote)) errors.push(`${key}: review the changed quote in links.jsonl\n  rendered: ${rendered}`);
  }
}
if (!noteIds.size) errors.push('No research notes were built.');

if (errors.length) {
  console.error([...new Set(errors)].join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Verified ${pages.size} pages, ${noteIds.size} notes, ${claims.size} claim anchors and ${relations.length} relations.`);
}
