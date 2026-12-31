#!/usr/bin/env node
// Run from the site root. Verify actual tracked content by default, not just filenames.
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
const web = ["admin-dashboard.css","admin-dashboard.html","admin-dashboard.js","auth-config.js","dashboard.css","dashboard.js","index.html","login.css","login.html","login.js","onboarding.css","owner-access.js","owner-dashboard.html","room-listings.js","staff-login.html","staff.js","style.css","tenant-dashboard.css","tenant-dashboard.html","tenant-dashboard.js"];
const required = [...web, '.gitignore', 'tools/check-release.mjs', 'tools/check-publication.mjs'];
const allowed = new Set([...required, 'README.md']);
const local = process.argv.length === 3 && process.argv[2] === '--local';
const fail = reason => { console.error('BLOCKED: ' + reason); process.exit(1); };
function git(...args) {
    try { return execFileSync('git', args, {stdio:['ignore','pipe','ignore']}); }
    catch { fail('A clean, readable Git index at the project root is required.'); }
}
if (!local && process.argv.length !== 2) fail('unexpected arguments');
if (!local && git('rev-parse','--show-prefix').toString().trim()) fail('wrong Git root');
const files = local ? [...allowed].filter(f => fs.existsSync(f)) :
    git('ls-files','--cached','-z').toString().split('\0').filter(Boolean);
if (new Set(files).size !== files.length || files.some(f => !allowed.has(f))) fail('unapproved, legacy or conflicted tracked files; review locally');
if (required.some(f => !files.includes(f))) fail('missing reviewed files');
if (!fs.lstatSync('tools').isDirectory()) fail('unsafe tools directory');
for (const file of files) {
    if (!fs.existsSync(file) || !fs.lstatSync(file).isFile()) fail('unsafe file type');
    const bytes = fs.readFileSync(file);
    if (!local && (!git('show', ':'+file).equals(bytes) || !/^100(644|755) /.test(git('ls-files','-s','--',file).toString()))) fail('index and working files must match');
    if (bytes.includes(0)) fail('unexpected binary content');
    const text = bytes.toString('utf8');
    if (file.endsWith('.html') && !/<title[^>]*>\s*AponNest\b/i.test(text)) fail('check page branding');
    if (/sb_secret_[\w-]{8,}|-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----|AGE-SECRET-KEY-1[0-9A-Z]{30,}|postgres(?:ql)?:\/\/[^\s/]+:[^\s/]+@|(?:gh[pousr]_|github_pat_)[\w]{22,}|(?:service_role_key|pgpassword|database_password|client_secret)\s*[:=]\s*['"][^'"\s]{6,}/i.test(text)) fail('possible private credential; inspect offline');
    for (const match of text.matchAll(/\beyJ[\w-]+\.([\w-]+)\.[\w-]+/g)) {
        try { if (JSON.parse(Buffer.from(match[1],'base64url')).role !== 'anon') fail('unexpected token'); }
        catch { fail('unrecognized token'); }
    }
}
console.log(local ? 'Local candidate allowlist passed. Git index NOT checked.' : 'Tracked content and allowlist passed.');
console.log('Heuristics only: manually review diffs, history, ignored files and the actual deployment bundle.');
