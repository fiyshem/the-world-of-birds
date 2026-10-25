#!/usr/bin/env node
'use strict';
const { images } = require('../data/site-data');
const sources = [...new Set(Object.values(images).flatMap((image) => [image.src, ...(image.fallbacks || [])]).filter(Boolean))];
const timeoutMs = Number(process.env.IMAGE_CHECK_TIMEOUT_MS) || 12000;
const concurrency = Math.max(1, Math.min(8, Number(process.env.IMAGE_CHECK_CONCURRENCY) || 5));
let cursor = 0;
let passed = 0;
let failed = 0;

async function verify(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetch(url, { method: 'GET', redirect: 'follow', signal: controller.signal, headers: { 'User-Agent': 'WorldOfBirdsImageCheck/1.0', 'Range': 'bytes=0-0' } });
    const contentType = (response.headers.get('content-type') || '').toLowerCase();
    const ok = response.ok && contentType.startsWith('image/');
    if (response.body) await response.body.cancel().catch(() => {});
    if (ok) { passed++; console.log(`OK    ${response.status} ${contentType.padEnd(18)} ${url}`); }
    else { failed++; console.error(`FAIL  ${response.status} ${contentType || '(no content-type)'} ${url}`); }
  } catch (error) {
    failed++;
    console.error(`FAIL  ${error.name === 'AbortError' ? 'TIMEOUT' : error.message} ${url}`);
  } finally { clearTimeout(timer); }
}
async function worker() {
  while (true) { const index = cursor++; if (index >= sources.length) break; await verify(sources[index]); }
}
(async () => {
  console.log(`Checking ${sources.length} unique remote image URLs (timeout ${timeoutMs} ms, concurrency ${concurrency})…\n`);
  await Promise.all(Array.from({ length: concurrency }, worker));
  console.log(`\nImage URL check finished: ${passed} working image URLs, ${failed} failed URLs, ${sources.length} tested.`);
  if (failed) { console.error('Some URLs may be temporarily unavailable or return a non-image response. The browser preflight will try alternatives when the site runs.'); process.exitCode = 1; }
})();
