import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { check, reportResults } from './check-external-links.mjs';
import { fetchRootFile } from './root-files.mjs';
import { diagnose } from './provider-diagnostics.mjs';

function captureSummary(t) {
  // Keep simulated failures out of real CI logs.
  t.mock.method(console, 'warn', () => {});
  t.mock.method(console, 'log', () => {});
  const folder = mkdtempSync(join(tmpdir(), 'docs-summary-'));
  const file = join(folder, 'summary.md');
  const previous = process.env.GITHUB_STEP_SUMMARY;
  process.env.GITHUB_STEP_SUMMARY = file;
  t.after(() => {
    if (previous === undefined) delete process.env.GITHUB_STEP_SUMMARY;
    else process.env.GITHUB_STEP_SUMMARY = previous;
    rmSync(folder, { recursive: true, force: true });
  });
  return () => readFileSync(file, 'utf8');
}

test('only final failures reach the summary, with exact artifact indexes and no URL secrets', async t => {
  const summary = captureSummary(t);
  const url = 'https://private:token@docs.test/secret?key=private#fragment';
  const waits = [];
  const status = code => async () => new Response(null, { status: code });
  let attempts = 0;
  const network = await check(url, async () => {
    attempts++;
    throw new Error('private details', { cause: { code: 'ECONNRESET' } });
  }, ms => waits.push(ms));
  assert.equal(attempts, 3);
  assert.deepEqual(waits, [1000, 2000]);
  const limited = await check(url, status(429), () => {});
  assert.equal(limited.outcome, 'rate-limited-unknown');
  const missing = await check(url, status(404), () => assert.fail('unexpected retry'));
  const auth = await check('https://www.themoviedb.org/settings/api', status(401));
  const blocked = await check('https://subdl.com/developers', status(403));
  const recovered = await check(url, status(200));
  assert.equal(reportResults([auth, blocked, recovered]), 0);
  assert.equal(reportResults([auth, network, limited, missing]), 3);
  assert.match(summary(), /docs\.test · report entry 2 .*Transport.*ECONNRESET/);
  assert.match(summary(), /report entry 3 .*Provider response.*HTTP 429/);
  assert.match(summary(), /report entry 4 .*Possible regression.*HTTP 404/);
  assert.equal(summary().trim().split('\n').length, 3);
  assert.doesNotMatch(summary(), /private|token|secret|fragment/);
});

test('a transient failure that recovers is still a success', async () => {
  const statuses = [503, 200];
  const result = await check('https://docs.test', async () => new Response(null, { status: statuses.shift() }), () => {});
  assert.equal(result.outcome, 'verified');
  assert.equal(result.diagnosis, undefined);
  assert.deepEqual(statuses, []);
});

test('unknown errors are inconclusive and never print arbitrary codes or messages', () => {
  const detail = diagnose({ error: Object.assign(new Error('secret'), { code: '::warning::secret' }) });
  assert.equal(detail.category, 'Possible regression');
  assert.doesNotMatch(JSON.stringify(detail), /secret/);
  assert.equal(diagnose({ error: new DOMException('secret', 'TimeoutError') }).category, 'Transport');
});

test('GitHub mirror failures return null for the existing fallback and offline mode never fetches', async t => {
  const summary = captureSummary(t);
  const offline = process.env.DOCS_OFFLINE;
  t.after(() => {
    if (offline === undefined) delete process.env.DOCS_OFFLINE;
    else process.env.DOCS_OFFLINE = offline;
  });
  delete process.env.DOCS_OFFLINE;
  const spec = { repo: 'Tuvima/project', path: 'SECURITY.md' };
  assert.equal(await fetchRootFile(spec, async () => new Response('document')), 'document');
  assert.equal(await fetchRootFile(spec, async () => new Response('private', { status: 502 })), null);
  assert.equal(await fetchRootFile({ ...spec, path: 'private\n::error::' }, async () => {
    throw Object.assign(new Error('private'), { code: 'ENOTFOUND' });
  }), null);
  process.env.DOCS_OFFLINE = '1';
  let requests = 0;
  assert.equal(await fetchRootFile(spec, async () => { requests++; }), null);
  assert.equal(requests, 0);
  assert.match(summary(), /Tuvima\/project\/SECURITY.md .*Provider response.*502/);
  assert.match(summary(), /Transport.*ENOTFOUND/);
  assert.doesNotMatch(summary(), /private|::error::/);
  assert.equal(summary().trim().split('\n').length, 2);
});
