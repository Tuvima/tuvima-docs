import { appendFileSync } from 'node:fs';

// Keep remote text, URLs, credentials and exception messages out of Actions summaries.
const networkErrors = new Set([
  'ENOTFOUND', 'EAI_AGAIN', 'ECONNRESET', 'ECONNREFUSED', 'ETIMEDOUT', 'ENETUNREACH',
  'EHOSTUNREACH', 'UND_ERR_CONNECT_TIMEOUT', 'UND_ERR_HEADERS_TIMEOUT', 'UND_ERR_BODY_TIMEOUT',
  'UND_ERR_SOCKET', 'CERT_HAS_EXPIRED', 'UNABLE_TO_VERIFY_LEAF_SIGNATURE', 'ERR_TLS_CERT_ALTNAME_INVALID',
]);

export function diagnose({ status, error }) {
  if (Number.isInteger(status) && status >= 100 && status <= 599) {
    if (status === 429 || status === 408 || status >= 500) {
      return { category: 'Provider response', evidence: `HTTP ${status}`, next: 'Check rate limits and provider availability.' };
    }
    if ([401, 403, 405, 451].includes(status)) {
      return { category: 'Provider response', evidence: `HTTP ${status}`, next: 'Check public access and provider restrictions.' };
    }
    return { category: 'Possible regression', evidence: `HTTP ${status}`, next: 'Check for a moved page or incorrect target.' };
  }
  const code = error?.cause?.code ?? error?.code;
  const timeout = error?.name === 'TimeoutError' || error?.name === 'AbortError';
  if (timeout || networkErrors.has(code)) {
    return { category: 'Transport', evidence: timeout ? 'Request interrupted' : code, next: 'Check runner connectivity, DNS and TLS.' };
  }
  return { category: 'Possible regression', evidence: 'Unclassified request failure', next: 'Inspect the target and checker before attributing cause.' };
}

export function linkTarget(url, index) {
  const host = new URL(url).hostname;
  return `External link · ${/^[a-z0-9.-]+$/.test(host) ? host : 'other host'} · report entry ${index + 1}`;
}

export function rootTarget({ repo, path }) {
  const source = `${repo}/${path}`;
  return `GitHub source · ${/^Tuvima\/[A-Za-z0-9-]+\/[A-Z_-]+\.md$/.test(source) ? source : 'repository file'}`;
}

export function reportFailure(target, { category, evidence, next }) {
  const line = `- ${target} — **${category}** (${evidence}). ${next}`;
  console.warn(line);
  if (process.env.GITHUB_STEP_SUMMARY) {
    try { appendFileSync(process.env.GITHUB_STEP_SUMMARY, `${line}\n`); }
    catch { console.warn('Could not write the job summary. See diagnostics above.'); }
  }
}
