#!/usr/bin/env node
// Run from the project root: node tools/check-release.mjs
// Offline, read-only checks; never executes application scripts or makes requests.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const root = process.cwd();
const pages = ['index.html','login.html','staff-login.html','owner-dashboard.html','tenant-dashboard.html','admin-dashboard.html'];
const scripts = ['auth-config.js','login.js','staff.js','dashboard.js','owner-access.js','room-listings.js','tenant-dashboard.js','admin-dashboard.js'];
const styles = ['style.css','login.css','dashboard.css','tenant-dashboard.css','admin-dashboard.css','onboarding.css'];
let failed = 0, checked = 0;
function check(ok, label) {
  checked++;
  if (!ok) { failed++; console.log('FAIL: ' + label); }
}
function fileExists(p) {
  try { return fs.statSync(p).isFile(); } catch { return false; }
}
const required = [...pages,...scripts,...styles];
for (const name of required) check(fileExists(path.join(root,name)), 'Missing ' + name);
for (const name of required) {
  const full = path.join(root,name);
  if (!fileExists(full)) continue;
  const source = fs.readFileSync(full,'utf8');
  if (name.endsWith('.js')) {
    const result = spawnSync(process.execPath, ['--check',full], {stdio:'ignore',timeout:15000});
    check(result.status === 0, name + ': JavaScript syntax check failed');
  }
  // These narrow signatures are only a basic warning, not a secret scanner.
  check(!/sb_secret_[A-Za-z0-9_-]{12,}|-----BEGIN (?:RSA |EC |OPENSSH |ENCRYPTED )?PRIVATE KEY-----/i.test(source), name + ': possible private credential (inspect privately)');
  if (!name.endsWith('.html')) continue;
  const html = source.replace(/<!--[\s\S]*?-->/g,'');
  const title = html.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
  check(Boolean(title && title[1].trim()), name + ': missing page title');
  // Check explicit relative local stylesheet/script/page references.
  for (const match of html.matchAll(/\b(?:src|href)\s*=\s*["']([^"']+)["']/gi)) {
    const ref = match[1].trim().split(/[?#]/)[0];
    if (!ref || /^(?:[a-z][a-z0-9+.-]*:|\/)/i.test(ref) || !/\.(?:html|css|js|mjs)$/i.test(ref)) continue;
    const resolved = path.resolve(path.dirname(full),ref);
    const relative = path.relative(root,resolved);
    check(relative !== '..' && !relative.startsWith('..'+path.sep) && !path.isAbsolute(relative) && fileExists(resolved), name + ': missing or unsafe relative dependency');
  }
}
console.log('Static release check: ' + (checked-failed) + '/' + checked + ' passed; ' + failed + ' failed.');
console.log('Scope: required files, titles, JavaScript syntax, explicit relative dependencies, and limited private-key signatures. No UI, auth, database, or security certification.');
process.exitCode = failed ? 1 : 0;
