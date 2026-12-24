// Fails when released files changed but the version did not, because teams only receive an update when the version changes.
// Usage: node scripts/check-version.mjs <base git ref>
import { execFileSync } from 'node:child_process';

const base = process.argv[2];
if (!base) { console.error('Give the git ref to compare with, for example origin/main.'); process.exit(1); }
const git = (...a) => execFileSync('git', a, { encoding: 'utf8' });
const changed = git('diff', '--name-only', `${base}...HEAD`, '--', 'plugins', 'dist', 'brand').trim();
const at = (ref) => JSON.parse(git('show', `${ref}:package.json`)).version;
if (changed && at(base) === at('HEAD')) {
  console.error(`These released files changed but the version is still ${at(base)}:\n${changed}\nRaise "version" in package.json and run "npm run build".`);
  process.exit(1);
}
console.log('Version check passed.');
