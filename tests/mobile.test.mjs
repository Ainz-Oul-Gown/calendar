import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(import.meta.dirname, '..');
const html = fs.readFileSync(path.join(rootDir, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(rootDir, 'sw.js'), 'utf8');

test('calendar has PWA manifest, responsive media query, and 16px mobile inputs', () => {
  assert.match(html, /rel="manifest"/);
  assert.match(html, /@media \(max-width:\s*768px\)/);
  assert.match(html, /font-size:\s*16px\s*!important/);
  assert.match(html, /\.day-progress-bar\s*\{[\s\S]*min-width:\s*0/);
  assert.match(html, /\.day-number\s*\{[\s\S]*justify-content:\s*flex-start/);
  assert.match(html, /@media \(max-width:\s*768px\)[\s\S]*\.progress-period\.inactive\s*\{[\s\S]*width:\s*5px/);
});

test('calendar registers network-first Service Worker for immediate PWA updates', () => {
  assert.match(html, /serviceWorker\.register\('\.\/sw\.js',\s*\{\s*updateViaCache:\s*'none'\s*\}/);
  assert.match(sw, /skipWaiting\(\)/);
  assert.match(sw, /cache:\s*'no-store'/);
});
