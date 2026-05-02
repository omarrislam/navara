#!/usr/bin/env node
/**
 * R15 — Frontend bundle safety check (Constitution IV.a).
 * Greps frontend/dist/ for known server-side secrets and exits non-zero on any match.
 */
const fs = require('fs');
const path = require('path');

const distDir = path.resolve(__dirname, '..', 'frontend', 'dist');

const FORBIDDEN = [
  'JWT_SECRET',
  'MYSQL_PASSWORD',
  'SMTP_PASS',
  'CLOUDINARY_API_SECRET',
  'ADMIN_PASSWORD_HASH',
];

if (!fs.existsSync(distDir)) {
  console.log(`[check-secrets] frontend/dist not found at ${distDir} — run \`npm run build\` in frontend/ first.`);
  process.exit(0);
}

function* walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) yield* walk(full);
    else yield full;
  }
}

const hits = [];
for (const file of walk(distDir)) {
  if (!/\.(js|mjs|cjs|html|css|map|json)$/i.test(file)) continue;
  const content = fs.readFileSync(file, 'utf8');
  for (const needle of FORBIDDEN) {
    if (content.includes(needle)) hits.push({ file, needle });
  }
}

if (hits.length > 0) {
  console.error('[check-secrets] FAIL — leaked secret references in frontend/dist/:');
  for (const { file, needle } of hits) {
    console.error(`  - ${needle} in ${path.relative(process.cwd(), file)}`);
  }
  process.exit(1);
}

console.log('[check-secrets] OK — no leaked secrets in frontend/dist/');
process.exit(0);
