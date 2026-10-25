#!/usr/bin/env node
'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const birds = require(path.join(root, 'content', 'birds.json'));
const dirs = [path.join(root, 'public', 'img')];
const exts = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];
const found = new Set();
for (const dir of dirs) {
  try {
    for (const name of fs.readdirSync(dir)) {
      const ext = path.extname(name).toLowerCase();
      if (exts.includes(ext)) found.add(path.basename(name, path.extname(name)).toLowerCase());
    }
  } catch (_) { /* Optional root-level image directory. */ }
}
const missing = birds.filter((bird) => !found.has(bird.image));
const matched = birds.length - missing.length;
console.log(`World of Birds photo coverage`);
console.log(`Catalogue bird keys: ${birds.length}`);
console.log(`Exact raster photos found: ${matched}`);
console.log(`Exact raster photos missing: ${missing.length}`);
console.log(`Supported: ${exts.join(', ')}`);

if (missing.length) {
  console.log('');
  console.log('Missing photo keys (first 40):');
  missing.slice(0, 40).forEach((bird) => console.log(`  ${bird.image}.jpg  — ${bird.name}`));
  if (missing.length > 40) console.log(`  … and ${missing.length - 40} more.`);
  console.log('');
  console.log('A matching raster photograph will be used where available; missing exact matches can use another available local photograph. No bird SVG illustration is used as a content-photo fallback.');
  process.exitCode = 1;
} else {
  console.log('All catalogue keys have matching local raster photos.');
}
