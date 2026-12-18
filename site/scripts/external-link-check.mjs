import { diagnose, linkTarget, reportFailure } from './provider-diagnostics.mjs';

// These destinations answer automated checkers with a known non-success status
// even though they work for readers. Accept only that exact status for that exact
// URL, not other errors or other paths on the same host.
const authenticatedDestinations = new Map([
  ['https://www.themoviedb.org/settings/api', { status: 401, outcome: 'authentication-required', reason: 'TMDB API settings requires a signed-in account.' }],
  ['https://github.com/Tuvima/tuvima-library/security/advisories/new', { status: 429, outcome: 'bot-blocked', reason: 'GitHub answers anonymous automated requests to its sign-in-only advisory form with 429.' }],
  ['https://www.qnap.com/en-us/how-to/tutorial/article/how-to-use-container-station-3', { status: 405, outcome: 'bot-blocked', reason: 'QNAP refuses automated link checkers with 405; the Container Station 3 guide opens normally in a browser.' }],
  ['https://subdl.com/developers', { status: 403, outcome: 'bot-blocked', reason: 'SubDL refuses automated link checkers; the page opens normally in a browser.' }],
]);

const pause = ms => new Promise(resolve => setTimeout(resolve, ms));
export async function check(url, fetchImpl = fetch, wait = pause) {
  let result;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const response = await fetchImpl(url, { signal: AbortSignal.timeout(15000), redirect: 'follow', headers: { 'user-agent': 'Tuvima-Documentation-Link-Check/1.0' } });
      await response.body?.cancel();
      const auth = authenticatedDestinations.get(url);
      result = { url, status: response.status, outcome: response.ok ? 'verified' : auth?.status === response.status ? auth.outcome : response.status === 429 ? 'rate-limited-unknown' : 'failed', ...(auth?.status === response.status ? { reason: auth.reason } : {}) };
      if (response.ok || (response.status < 500 && response.status !== 429)) break;
    } catch (error) { result = { url, outcome: 'unavailable', diagnosis: diagnose({ error }) }; }
    if (attempt < 2) await wait(1000 * (attempt + 1));
  }
  if (result.outcome === 'failed' || result.outcome === 'rate-limited-unknown') {
    result.diagnosis = diagnose(result);
  }
  return result;
}

export function reportResults(results) {
  let failures = 0;
  for (const [index, result] of results.entries()) {
    if (['verified', 'authentication-required', 'bot-blocked'].includes(result.outcome)) continue;
    failures++;
    reportFailure(linkTarget(result.url, index), result.diagnosis);
  }
  console.log(`External links: ${results.filter(r => r.outcome === 'verified').length} verified; ${results.filter(r => r.outcome === 'authentication-required').length} requires sign-in; ${results.filter(r => r.outcome === 'bot-blocked').length} blocks automated checks; ${failures} failed or unknown.`);
  return failures;
}
