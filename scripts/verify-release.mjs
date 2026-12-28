import { spawnSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
const tests = readdirSync('tests')
  .filter(name => name.endsWith('.test.mjs'))
  .sort()
  .map(name => `tests/${name}`);
const checks = [
  // Fast, cheap gates first: formatting and the lint ratchet.
  ['npm', ['run', 'format:check']],
  ['npm', ['run', 'lint']],
  ['node', ['--test', ...tests]],
  ['npm', ['run', 'typecheck:convex']],
  ['npm', ['run', 'build']],
  ['npm', ['audit', '--audit-level=moderate']],
  ['node', ['scripts/run-browser-tests.mjs']],
  ['node', ['scripts/test-demo-browser.mjs', 'catalyst']],
  ['node', ['tests/retail-browser.mjs']],
  // Settings › Business details with a full document: no block over another, nothing typed is lost.
  ['node', ['tests/business-details-browser.mjs']],
  ['node', ['tests/retail-tech-browser.mjs']],
  ['node', ['tests/real-estate-browser.mjs']],
  // Media & production is a preview pack (not live): its suite proves the workspace before any release decision.
  ['node', ['tests/media-browser.mjs']],
  ['node', ['tests/fitness-browser.mjs']],
  // Dental clinics: the six-tab Visits workspace (ascend/dental.md) replaced the old dental screens and their suite.
  ['node', ['tests/dental-browser.mjs']],
  // Air conditioning: the six-tab Jobs workspace (ascend/hvac.md) with contracts, a technician's limits and Insights.
  ['node', ['tests/hvac-browser.mjs']],
  ['node', ['tests/hasib-industries-browser.mjs', 'construction', 'automotive']],
  // A slow answer for the view just left never replaces the new view (automotive, construction).
  ['node', ['tests/latest-response-browser.mjs']],
  // A link's ?action= opens its form in every six-tab workspace (dental, hvac, media, real estate, fitness).
  ['node', ['tests/action-links-browser.mjs']],
  // End to end on the real-logic demo: rules that send themselves, Adiba's offers and the customer's yes, Layla's intake (Releases A and B, and Air conditioning).
  ['node', ['tests/ascend-e2e-browser.mjs']],
];
for (const [command, args] of checks) {
  console.log(`Release check: ${command} ${args.join(' ')}`);
  const result = spawnSync(command, args, { stdio: 'inherit' });
  if (result.status !== 0) process.exit(result.status || 1);
}
console.log(
  'Local release verification passed. Migration and live integration evidence are separate production gates.',
);
