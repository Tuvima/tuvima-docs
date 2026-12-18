import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { load } from 'cheerio';
import { base, origin, repoUrl } from './content-contract.mjs';
import { check, reportResults } from './external-link-check.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const urls = new Set();
async function collect(dir) {
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) await collect(file);
    else if (entry.name.endsWith('.html')) {
      const $ = load(await fs.readFile(file, 'utf8'));
      for (const element of $('a[href]').toArray()) {
        const raw = $(element).attr('href');
        if (!/^https?:\/\//.test(raw)) continue;
        const url = new URL(raw);
        // Reserved instructional hosts are examples, never availability claims.
        if (['localhost', '127.0.0.1', '[::1]', 'example.com', 'example.org', 'example.net'].includes(url.hostname) || url.hostname.endsWith('.example')) continue;
        // Per-page "Edit page" links open GitHub's sign-in-gated editor, which answers bots with 429.
        // validate-site.mjs already proves each page carries the exact edit link for its source file.
        if (url.href.startsWith(`${repoUrl}/edit/main/content/`)) continue;
        if (url.origin === origin && url.pathname.startsWith(`${base}/`)) continue;
        url.hash = ''; urls.add(url.href);
      }
    }
  }
}

await collect(path.join(root, 'dist'));
const results = [];
const queue = [...urls];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) results.push(await check(queue.shift())); }));
results.sort((a, b) => a.url.localeCompare(b.url));
await fs.writeFile(path.join(root, 'external-links-report.json'), `${JSON.stringify(results, null, 2)}\n`);
if (reportResults(results)) process.exitCode = 1;
