'use strict';

const fs = require('fs');
const path = require('path');

const { pages, home, navGroups, allPages, species, glossary, images } = require('../data/site-data');
const speciesDetails = require('../data/species-details');
const birdCatalogue = require('../content/birds.json');
const learningTopics = require('../content/topics.json');
const birdSlugSet = new Set(birdCatalogue.map((bird) => bird.slug));
const topicSlugSet = new Set(learningTopics.map((topic) => topic.slug));
const errors = [];
const add = (message) => errors.push(message);
const pageSlugs = allPages.map((page) => page.slug);
const pageSlugSet = new Set(pageSlugs);

if (new Set(pageSlugs).size !== pageSlugs.length) add('Page slugs must be unique.');
if (!home || home.slug !== 'home') add('Home page must have slug="home".');
if (Object.keys(pages).length < 12) add('Expected at least 12 educational topic pages.');
if (species.length < 8) add('Species encyclopedia unexpectedly contains too few profiles.');
if (Object.keys(speciesDetails).length !== species.length) add('Every species should have one detailed spotlight profile.');
for (const bird of species) { if (!bird.slug) add(`Species ${bird.name} needs a stable slug.`); if (!speciesDetails[bird.slug]) add(`Species ${bird.name} is missing a detailed spotlight.`); }
if (glossary.length < 10) add('Glossary unexpectedly contains too few terms.');
if (birdCatalogue.length < 160) add('Expected at least 160 bird catalogue records.');
if (new Set(birdCatalogue.map((bird) => bird.slug)).size !== birdCatalogue.length) add('Bird catalogue slugs must be unique.');
if (new Set(birdCatalogue.map((bird) => bird.name.toLocaleLowerCase())).size !== birdCatalogue.length) add('Bird catalogue common names must be unique.');
if (new Set(birdCatalogue.map((bird) => bird.scientific.toLocaleLowerCase())).size !== birdCatalogue.length) add('Bird catalogue scientific names must be unique.');
if (new Set(birdCatalogue.map((bird) => bird.image)).size !== birdCatalogue.length) add('Bird catalogue image keys must be unique.');
for (const bird of birdCatalogue) { if (!bird.name || !bird.scientific || !bird.slug || !bird.image || !bird.metadata || !bird.taxonomy) add(`Bird record ${bird.name || '(unnamed)'} has incomplete metadata.`); if (bird.slug !== bird.image) add(`Bird record ${bird.name} should use its stable slug as its image key for consistent filenames.`); }
if (learningTopics.length < 30) add('Expected at least 30 learning modules.');
if (new Set(learningTopics.map((topic) => topic.slug)).size !== learningTopics.length) add('Learning module slugs must be unique.');
for (const topic of learningTopics) { if (!topic.title || !topic.summary || !Array.isArray(topic.sections) || !topic.sections.length) add(`Learning module ${topic.slug || '(unnamed)'} is incomplete.`); }
const requiredExpansionPages = ['birdwatching-notebook','species-comparison','seasonal-calendar','bird-photography','backyard-birds','citizen-science','migration-flyways','conservation-action','bird-friendly-cities','acoustic-monitoring'];
for (const slug of requiredExpansionPages) if (!pages[slug]) add(`Expanded learning page missing: /${slug}`);

const layoutTemplates = {
  'field-notebook':'field-notebook.ejs', 'species-compare':'species-compare.ejs',
  'seasonal-calendar':'seasonal-calendar.ejs', 'action-planner':'action-planner.ejs',
  'conservation':'conservation.ejs', 'extinct':'extinct.ejs', 'field-guide':'field-guide.ejs',
  'learning':'learning.ejs', 'glossary':'glossary.ejs', 'resources':'resources.ejs',
  'encyclopedia':'encyclopedia.ejs', 'atlas':'atlas.ejs', 'home':'home.ejs',
  'editorial':'topic.ejs', 'split':'topic.ejs', 'cards':'topic.ejs'
};
for (const page of allPages) {
  const templateName = page.slug === 'bird-science' ? 'bird-science.ejs' : layoutTemplates[page.layout];
  if (!templateName) add(`Page /${page.slug} has an unmapped layout "${page.layout}".`);
  else if (!fs.existsSync(path.join(__dirname, '..', 'views', 'pages', templateName))) add(`Page /${page.slug} needs its layout template ${templateName}.`);
}

// Enforce photo-only content imagery: every HTML image must use the raster-photo resolver,
// not a bundled SVG illustration or a direct static illustration path.
for (const name of fs.readdirSync(path.join(__dirname, '..', 'views', 'pages')).filter((item) => item.endsWith('.ejs'))) {
  const templatePath = path.join(__dirname, '..', 'views', 'pages', name);
  const template = fs.readFileSync(templatePath, 'utf8');
  const imageTagCount = (template.match(/<img\b/g) || []).length;
  const photoRouteCount = (template.match(/src="\/photo\//g) || []).length;
  if (imageTagCount !== photoRouteCount) add(`${name}: every content image must use the /photo/:key raster resolver (${imageTagCount} image tags, ${photoRouteCount} photo routes).`);
  if (/src="[^"\n]*\.svg(?:[?#][^"\n]*)?"/i.test(template)) add(`${name}: content images must not use SVG illustration sources.`);
}
if (!fs.readFileSync(path.join(__dirname, '..', 'server.js'), 'utf8').includes("app.get('/photo/:key'")) add('Photo-only /photo/:key route is missing.');


if (pageSlugSet.has('image-library')) add('The internal image filename/source checklist must not be published as a site page.');
for (const publicView of ['views/partials/head.ejs','views/partials/footer.ejs', ...fs.readdirSync(path.join(__dirname, '..', 'views', 'pages')).filter(name => name.endsWith('.ejs')).map(name => `views/pages/${name}`)]) {
  const source = fs.readFileSync(path.join(__dirname, '..', publicView), 'utf8');
  if (/D:\\\\about_birds|public[\/\\]img|content[\/\\]birds\.json|Metadata is stored in|Add <code>/.test(source)) add(`${publicView}: internal folders, filenames or development instructions must not be visible to site visitors.`);
  if (/href=\"\/image-library\"/.test(source)) add(`${publicView}: remove the unpublished image filename/source page link.`);
}

const checkInternalHref = (href, context) => {
  if (typeof href !== 'string' || !href.startsWith('/')) return;
  const route = href.split('#')[0].split('?')[0];
  if (!route || route === '/') return;
  if (route.startsWith('/species/')) { if (!species.some(bird => `/species/${bird.slug}` === route)) add(`${context}: no species profile for ${route}`); return; }
  if (route === '/birds' || route === '/learning-library') return;
  if (route.startsWith('/birds/')) { if (!birdSlugSet.has(route.slice('/birds/'.length))) add(`${context}: no catalogue profile for ${route}`); return; }
  if (route.startsWith('/learn/')) { if (!topicSlugSet.has(route.slice('/learn/'.length))) add(`${context}: no learning module for ${route}`); return; }
  if (!pageSlugSet.has(route.slice(1))) add(`${context}: no page data found for internal route ${route}`);
};

for (const group of navGroups) {
  if (!group.title || !Array.isArray(group.items)) add('Each navigation group must have a title and items array.');
  for (const item of group.items || []) checkInternalHref(item.href, `Navigation item ${item.label || '(unnamed)'}`);
}
// Validate static internal links in the shared top-bar and footer as well as sidebar data.
for (const relativePath of ['views/partials/head.ejs', 'views/partials/footer.ejs', ...fs.readdirSync(path.join(__dirname, '..', 'views', 'pages')).filter(name => name.endsWith('.ejs')).map(name => `views/pages/${name}`)]) {
  const template = fs.readFileSync(path.join(__dirname, '..', relativePath), 'utf8');
  const pattern = /href="(\/[^"#]*)"/g;
  let match;
  while ((match = pattern.exec(template)) !== null) {
    if (match[1].includes('<%')) continue;
    const href = match[1].split('?')[0];
    if (href.startsWith('/css/') || href.startsWith('/js/') || href.startsWith('/img/') || href.startsWith('/#')) continue;
    checkInternalHref(href, `${relativePath} link`);
  }
  if (relativePath.startsWith('views/pages/') && /<main\b|<\/main\s*>/i.test(template)) add(`${relativePath}: nested main tags belong in shared head/footer only.`);
}
function walk(value, context = 'data') {
  if (!value || typeof value !== 'object') return;
  if (Array.isArray(value)) return value.forEach((item, index) => walk(item, `${context}[${index}]`));
  for (const [key, child] of Object.entries(value)) {
    if (key === 'href') checkInternalHref(child, context);
    if (key === 'src' && typeof child === 'string' && child.startsWith('/img/')) add(`${context}: obsolete local image path ${child}`);
    walk(child, `${context}.${key}`);
  }
}
walk({ pages, home, navGroups, species, glossary });
for (const [key, image] of Object.entries(images)) {
  if (!image.alt) add(`Image ${key} needs alt text.`);
  if (!image.photoName) add(`Image ${key} needs a photoName for raster photo lookup.`);
}
for (const [slug, page] of Object.entries(pages)) {
  if (slug !== page.slug) add(`Page key "${slug}" does not match its slug "${page.slug}".`);
  if (!page.title || !page.description || !page.intro) add(`Page "${slug}" needs title, description and intro content.`);
  if (page.heroImage && (!page.heroImage.photoName || !page.heroImage.alt)) add(`Page "${slug}" has an incomplete local photo description.`);
  const sectionIds = (page.sections || []).map((section) => section.id);
  if (sectionIds.some((id) => !id)) add(`Page "${slug}" has a section without an id.`);
  if (new Set(sectionIds).size !== sectionIds.length) add(`Page "${slug}" has duplicate section ids.`);
}
if (errors.length) {
  console.error('\nData check failed:'); errors.forEach((error) => console.error(` - ${error}`)); process.exitCode = 1;
} else {
  console.log(`Data check passed: ${allPages.length + Object.keys(speciesDetails).length + birdCatalogue.length + learningTopics.length + 2} educational routes, ${birdCatalogue.length} catalogue birds, ${learningTopics.length} learning modules, ${species.length} spotlight profiles, ${glossary.length} glossary terms, ${navGroups.length} navigation groups.`);
}
