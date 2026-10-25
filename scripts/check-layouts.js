'use strict';

const fs = require('node:fs');
const path = require('node:path');
const { allPages, home, pages } = require('../data/site-data');
const birds = require('../content/birds.json');
const root = path.join(__dirname, '..');
const errors = [];
const add = (message) => errors.push(message);
const head = fs.readFileSync(path.join(root, 'views', 'partials', 'head.ejs'), 'utf8');
const css = fs.readFileSync(path.join(root, 'public', 'css', 'styles.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'public', 'js', 'main.js'), 'utf8');

// Only true canvas-style routes should remove the shared frame padding. Bird profile
// routes are created by /birds/:slug and are the only bird-* pages without a page layout.
const usesMassiveFrame = (page) => page.slug === 'bird-science'
  || page.slug === 'birds'
  || page.slug === 'learning-library'
  || page.slug.startsWith('learn-')
  || (page.slug.startsWith('bird-') && !page.layout);

if (/page\.slug\.startsWith\('bird-'\)\s*\|\|/.test(head)) {
  add('The shared page frame must not apply full-bleed layout to every bird-* slug.');
}
if (!head.includes("(page.slug.startsWith('bird-') && !page.layout)")) {
  add('The shared frame should reserve the bird-* full-bleed exception for catalogue profiles without a page layout.');
}
for (const slug of ['bird-photography', 'bird-sounds', 'bird-friendly-cities']) {
  const page = pages[slug];
  if (!page) add(`Expected page /${slug} is missing.`);
  else if (usesMassiveFrame(page)) add(`/${slug} should use the normal padded article frame, not full bleed.`);
}
if (!usesMassiveFrame({ slug: 'bird-science', layout: 'split' })) add('/bird-science should retain its specialist full-bleed frame.');
if (!usesMassiveFrame({ slug: 'bird-example', layout: undefined })) add('Bird profile pages without a layout should retain their full-bleed frame.');

// Public content image keys must match the actual 170-photo catalogue. This guards
// against fallback substitutions that would display a different species than the alt text.
const knownPhotoKeys = new Set(birds.map((bird) => bird.image));
function inspectImages(value, context = 'page data') {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach((item, i) => inspectImages(item, `${context}[${i}]`));
  for (const [key, child] of Object.entries(value)) {
    if (key === 'photoName' && typeof child === 'string' && child !== 'bird-placeholder' && !knownPhotoKeys.has(child)) {
      add(`${context}: photo key "${child}" does not match a catalogue image filename.`);
    } else inspectImages(child, `${context}.${key}`);
  }
}
inspectImages([home, ...allPages]);

// A large photo catalog is only useful when editorial feature boxes do not reuse the same bird photo.
const editorialImageKeys = new Map();
function collectEditorialImage(owner, image, label) {
  if (!image || !image.photoName) return;
  const places = editorialImageKeys.get(image.photoName) || [];
  places.push(label);
  editorialImageKeys.set(image.photoName, places);
}
function collectEditorialArray(owner, property, pageLabel) {
  for (const [index, item] of (owner[property] || []).entries()) {
    if (item && item.image) collectEditorialImage(owner, item.image, `${pageLabel} ${property}[${index}] ${item.title || item.name || ''}`);
  }
}
for (const page of [home, ...Object.values(pages)]) {
  collectEditorialImage(page, page.heroImage, `${page.title} hero`);
  collectEditorialArray(page, 'featured', page.title);
  collectEditorialArray(page, 'cards', page.title);
}
// Reserve named species-encyclopedia tiles as a group; each should show a different matching species photo.
for (const item of (pages['species-encyclopedia']?.species || [])) {
  if (item.image) collectEditorialImage(item, item.image, `${item.name} species tile`);
}
for (const [key, places] of editorialImageKeys) {
  if (places.length > 1) add(`Editorial photo "${key}" repeats across distinct image boxes: ${places.join('; ')}.`);
}
const learningTemplate = fs.readFileSync(path.join(root, 'views', 'pages', 'learning-library.ejs'), 'utf8');
if (!learningTemplate.includes('learning-hero-caption') || !css.includes("forest-canopy-learning.jpg")) {
  add('Learning Library needs the forest-photo hero and its caption hook.');
}

const photography = pages['bird-photography'];
if (!photography || photography.sections.length < 3) add('The photography page needs its three core guide sections.');
if (photography) {
  const hrefs = (photography.cards || []).map((card) => card.href);
  if (new Set(hrefs).size !== hrefs.length) add('Photography related cards should not send multiple cards to the same destination.');
  if (hrefs.length < 3) add('Photography related cards should offer at least three distinct next steps.');
}

// If a photo cannot load, its whole frame must collapse so it never leaves a giant blank panel.
if (!js.includes('photo-frame-unavailable')) add('Image error handling must mark unavailable photo frames for collapse.');
if (!css.includes('.photo-frame-unavailable { display: none !important; }')) add('Missing-photo frames must be hidden instead of leaving blank blocks.');
if (!css.includes('.article-heading-row.photo-layout-without-image')) add('Article hero layout must expand when a hero photo is unavailable.');

if (errors.length) {
  console.error('\nLayout/photo regression check failed:');
  errors.forEach((error) => console.error(` - ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Layout/photo regression check passed: ${allPages.length} content routes inspected; padded article pages stay contained; every public photo key maps to the 170-photo catalogue; editorial image boxes use unique photos; Learning Library forest hero is wired; Photography related links are unique.`);
}
