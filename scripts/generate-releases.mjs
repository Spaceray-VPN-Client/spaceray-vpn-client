#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const REPO = process.env.GITHUB_REPOSITORY || 'Spaceray-VPN-Client/spaceray-vpn-client';
const TOKEN = process.env.GITHUB_TOKEN || process.env.GH_TOKEN || '';
const OUT_FILE = path.resolve(process.cwd(), 'releases.json');

const headers = {
  Accept: 'application/vnd.github+json',
  'User-Agent': 'spaceray-releases-generator'
};
if (TOKEN) {
  headers.Authorization = `Bearer ${TOKEN}`;
}

function cleanVer(tag) {
  return String(tag || '').replace(/^(win|windows|android)-/i, '').replace(/^v/i, '');
}

function extractDigest(asset) {
  const raw = String(asset?.digest || '').trim();
  const m = raw.match(/^sha256:([a-f0-9]{64})$/i);
  return m ? m[1].toLowerCase() : '';
}

async function parseShaFile(url) {
  const map = new Map();
  if (!url) return map;
  try {
    const res = await fetch(url, { headers: { 'User-Agent': 'spaceray-releases-generator' } });
    if (!res.ok) return map;
    const text = await res.text();
    for (const line of text.split(/\r?\n/)) {
      const m = line.trim().match(/^([a-f0-9]{64})\s+\*?(.+)$/i);
      if (m) {
        map.set(m[2].trim().toLowerCase(), m[1].toLowerCase());
      }
    }
  } catch {}
  return map;
}

function serializeAsset(asset, shaMap) {
  if (!asset) return null;
  const name = String(asset.name || '');
  const sha256 = extractDigest(asset) || shaMap.get(name.toLowerCase()) || '';
  return {
    name,
    size: Number(asset.size) || 0,
    downloads: Number(asset.download_count) || 0,
    url: String(asset.browser_download_url || ''),
    sha256
  };
}

async function main() {
  const apiUrl = `https://api.github.com/repos/${REPO}/releases?per_page=30`;
  const res = await fetch(apiUrl, { headers });
  if (!res.ok) {
    throw new Error(`GitHub API error: ${res.status} ${res.statusText}`);
  }
  const releases = await res.json();
  if (!Array.isArray(releases)) {
    throw new Error('Unexpected GitHub releases payload');
  }

  let winRel = null;
  let andRel = null;
  let totalDownloads = 0;

  for (const rel of releases) {
    if (!rel || rel.draft || rel.prerelease) continue;
    const assets = Array.isArray(rel.assets) ? rel.assets : [];
    for (const a of assets) {
      totalDownloads += Number(a?.download_count) || 0;
    }

    const tag = String(rel.tag_name || '');
    const exeSetup = assets.find(a => /setup.*\.exe$/i.test(String(a.name || '')))
      || assets.find(a => /\.exe$/i.test(String(a.name || '')));
    const portableZip = assets.find(a => /\.zip$/i.test(String(a.name || '')))
      || assets.find(a => /\.exe$/i.test(String(a.name || '')) && a !== exeSetup);
    const shaAsset = assets.find(a => /sha256/i.test(String(a.name || '')));
    const apkAsset = assets.find(a => /universal.*\.apk$/i.test(String(a.name || '')))
      || assets.find(a => /arm64-v8a.*\.apk$/i.test(String(a.name || '')))
      || assets.find(a => /\.apk$/i.test(String(a.name || '')));

    if (!winRel && (/^win/i.test(tag) || exeSetup) && exeSetup) {
      const shaMap = await parseShaFile(shaAsset?.browser_download_url);
      winRel = {
        tag,
        version: cleanVer(tag),
        name: String(rel.name || `Spaceray Windows ${cleanVer(tag)}`),
        published_at: String(rel.published_at || ''),
        release_url: String(rel.html_url || `https://github.com/${REPO}/releases/tag/${tag}`),
        changelog: String(rel.body || '').trim(),
        installer: serializeAsset(exeSetup, shaMap),
        portable: serializeAsset(portableZip, shaMap),
        checksums_url: shaAsset ? String(shaAsset.browser_download_url || '') : ''
      };
    }

    if (!andRel && (/^android/i.test(tag) || apkAsset) && apkAsset) {
      const shaMap = await parseShaFile(shaAsset?.browser_download_url);
      andRel = {
        tag,
        version: cleanVer(tag),
        name: String(rel.name || `Spaceray Android ${cleanVer(tag)}`),
        published_at: String(rel.published_at || ''),
        release_url: String(rel.html_url || `https://github.com/${REPO}/releases/tag/${tag}`),
        changelog: String(rel.body || '').trim(),
        apk: serializeAsset(apkAsset, shaMap),
        checksums_url: shaAsset ? String(shaAsset.browser_download_url || '') : ''
      };
    }
  }

  const output = {
    generated_at: new Date().toISOString(),
    repository: REPO,
    total_downloads: totalDownloads,
    windows: winRel,
    android: andRel
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(output, null, 2) + '\n', 'utf8');
  console.log(`Generated releases.json (Windows: ${winRel?.tag || 'none'}, Android: ${andRel?.tag || 'none'})`);
}

main().catch(err => {
  console.error(err);
  process.exit(1);
});
