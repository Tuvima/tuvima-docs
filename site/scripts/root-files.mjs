// Pages that mirror files which must stay at the root of a product repository
// (CONTRIBUTING.md, SECURITY.md, ...). The site rebuilds weekly, so these are fetched
// when the site is built; the committed copy is the fallback when GitHub cannot be reached.
import { diagnose, reportFailure, rootTarget } from './provider-diagnostics.mjs';

const blob = 'https://github.com/Tuvima/tuvima-library/blob/main';
// Outside links in root files that the docs link check cannot reach, pointed at the same
// project's own site. Library's file is read-only from here, so the swap happens on the way in.
const outsideLinkSwaps = { 'https://github.com/microsoft/onnxruntime': 'https://onnxruntime.ai/' };
const legacyMoves = { 'reference/attributions/': 'products/library/policies/attributions/', 'product/license/': 'products/library/policies/license/', 'product/security/': 'products/library/policies/security/' };

/** Point links in a root file at their pages on the hub. Safe to run on already-converted text. */
export function transformRootFile(text) {
  return text.replace(/\r\n/g, '\n')
    .replace(/<(https:\/\/[^>\s]+)>|\((https:\/\/[^)\s]+)\)/g, (match, angle, paren) => { const swap = outsideLinkSwaps[angle ?? paren]; return swap ? (angle ? `<${swap}>` : `(${swap})`) : match; })
    .replace(/\]\((?:\.\.\/)*CODE_OF_CONDUCT\.md\)/g, '](/products/library/policies/code-of-conduct.md)')
    .replace(/\]\((?:\.\.\/)*SECURITY\.md\)/g, '](/products/library/policies/security.md)')
    .replace(/\]\((?:\.\.\/)*(LICENSE|\.github\/workflows\/provider-integration\.yml|AGENTS\.md|CLAUDE\.md)\)/g, `](${blob}/$1)`)
    .replace(/https:\/\/tuvima\.github\.io\/tuvima-library\/([^\s)"']*)/g, (_, rest) => `/${legacyMoves[rest.split('#')[0]] ? legacyMoves[rest.split('#')[0]] + (rest.includes('#') ? '#' + rest.split('#')[1] : '') : `products/library/${rest}`}`);
}
/** Body of the file as published by its repository, or null when offline or not found. */
export async function fetchRootFile(spec, fetchImpl = globalThis.fetch) {
  if (process.env.DOCS_OFFLINE) return null;
  try {
    const response = await fetchImpl(`https://raw.githubusercontent.com/${spec.repo}/main/${spec.path}`, { signal: AbortSignal.timeout(15000) });
    if (response.ok) return await response.text();
    reportFailure(rootTarget(spec), diagnose(response));
  } catch (error) {
    reportFailure(rootTarget(spec), diagnose({ error }));
  }
  return null;
}
/** Split a staged page into its front matter text and body. */
export function splitFrontMatter(text) {
  const match = text.match(/^﻿?---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  return match ? { front: match[1], body: text.slice(match[0].length) } : null;
}
