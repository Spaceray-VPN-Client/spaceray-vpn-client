#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const OFFLINE = process.argv.includes('--offline');
const HTML_FILES = ['index.html', 'help.html', 'privacy.html'];

let errors = 0;
function fail(msg) {
  console.error(`ERROR: ${msg}`);
  errors++;
}
function ok(msg) {
  console.log(`OK: ${msg}`);
}

function checkHtml(fileName) {
  const fullPath = path.join(ROOT, fileName);
  if (!fs.existsSync(fullPath)) {
    fail(`Missing HTML file: ${fileName}`);
    return;
  }
  const html = fs.readFileSync(fullPath, 'utf8');
  if (!/^<!doctype html>/i.test(html.trim())) {
    fail(`${fileName}: missing <!doctype html>`);
  }
  if (!/<html\s+[^>]*lang=/i.test(html)) {
    fail(`${fileName}: missing lang attribute on <html>`);
  }
  if (!/<title>[^<]+<\/title>/i.test(html)) {
    fail(`${fileName}: missing <title>`);
  }
  if (!/<meta\s+[^>]*name=["']description["'][^>]*content=["'][^"']+["']/i.test(html)) {
    fail(`${fileName}: missing meta description`);
  }
  if (!/<meta\s+[^>]*property=["']og:title["'][^>]*content=["'][^"']+["']/i.test(html)) {
    fail(`${fileName}: missing og:title`);
  }

  const assetRegex = /(?:src|href)=["'](\.\/[^"'#?]+)["']/gi;
  let match;
  while ((match = assetRegex.exec(html)) !== null) {
    const rel = match[1];
    if (rel === './') continue;
    const target = path.resolve(ROOT, rel);
    if (!fs.existsSync(target)) {
      fail(`${fileName}: missing local asset or page "${rel}"`);
    }
  }
  ok(`${fileName} structure and local references valid`);
}

async function checkUrlReachable(url, label) {
  try {
    let res = await fetch(url, { method: 'HEAD', redirect: 'follow' });
    if (res.status === 405 || res.status === 403) {
      res = await fetch(url, { method: 'GET', headers: { Range: 'bytes=0-0' }, redirect: 'follow' });
    }
    if (!res.ok) {
      fail(`${label} returned HTTP ${res.status}: ${url}`);
    } else {
      ok(`${label} reachable (${res.status})`);
    }
  } catch (err) {
    fail(`${label} network error: ${err.message}`);
  }
}

async function checkReleasesJson() {
  const relPath = path.join(ROOT, 'releases.json');
  if (!fs.existsSync(relPath)) {
    fail('Missing releases.json');
    return;
  }
  let data;
  try {
    data = JSON.parse(fs.readFileSync(relPath, 'utf8'));
  } catch (err) {
    fail(`releases.json invalid JSON: ${err.message}`);
    return;
  }

  const shaRegex = /^[a-f0-9]{64}$/i;
  const targets = [
    ['windows.installer', data.windows?.installer],
    ['windows.portable', data.windows?.portable],
    ['android.apk', data.android?.apk]
  ];

  for (const [label, asset] of targets) {
    if (!asset) continue;
    if (!asset.name || !asset.url || !asset.url.startsWith('https://')) {
      fail(`releases.json: invalid URL or name for ${label}`);
    }
    if (!Number.isFinite(asset.size) || asset.size <= 0) {
      fail(`releases.json: invalid size for ${label}`);
    }
    if (!shaRegex.test(String(asset.sha256 || ''))) {
      fail(`releases.json: missing or malformed SHA-256 for ${label}`);
    } else {
      ok(`releases.json ${label} schema & SHA-256 valid`);
    }
    if (!OFFLINE && asset.url) {
      await checkUrlReachable(asset.url, `releases.json ${label}`);
    }
  }

  // Cross-check SHA256SUMS.txt if online
  if (!OFFLINE) {
    for (const [platform, entry, asset] of [
      ['windows', data.windows, data.windows?.installer],
      ['android', data.android, data.android?.apk]
    ]) {
      if (!entry?.checksums_url || !asset?.sha256) continue;
      try {
        const res = await fetch(entry.checksums_url, { redirect: 'follow' });
        if (!res.ok) {
          fail(`${platform} checksums_url HTTP ${res.status}`);
          continue;
        }
        const txt = await res.text();
        if (!txt.toLowerCase().includes(asset.sha256.toLowerCase())) {
          fail(`${platform} SHA-256 in releases.json does not match SHA256SUMS.txt`);
        } else {
          ok(`${platform} SHA-256 matches SHA256SUMS.txt`);
        }
      } catch (err) {
        fail(`${platform} checksums check failed: ${err.message}`);
      }
    }
  }
}

async function main() {
  for (const f of HTML_FILES) {
    checkHtml(f);
  }
  await checkReleasesJson();

  if (errors > 0) {
    console.error(`\nSite check failed with ${errors} error(s).`);
    process.exit(1);
  }
  console.log('\nAll site checks passed.');
}

main();
