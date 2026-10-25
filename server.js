const path = require('path');
const fs = require('fs');
const express = require('express');
const helmet = require('helmet');
const compression = require('compression');
const { pages, home, navGroups, allPages, species, glossary } = require('./data/site-data');
const speciesDetails = require('./data/species-details');
const birdCatalogue = require('./content/birds.json');
const learningTopics = require('./content/topics.json');
const birdBySlug = new Map(birdCatalogue.map((bird) => [bird.slug, bird]));
const topicBySlug = new Map(learningTopics.map((topic) => [topic.slug, topic]));
const topicCategories = [...new Set(learningTopics.map((topic) => topic.category))];
const topicCategoryLabels = { biology: 'Biology', evolution: 'Evolution', reference: 'Reference', world: 'World & regions', habitats: 'Habitats', ecology: 'Ecology', movement: 'Migration', 'life-cycle': 'Life cycles', behaviour: 'Behaviour', conservation: 'Conservation', field: 'Field skills', research: 'Research methods' };
const topicCategoryList = topicCategories.map((key) => ({ key, label: topicCategoryLabels[key] || key }));

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const ROOT = __dirname;
const RASTER_EXTENSIONS = ['.webp', '.jpg', '.jpeg', '.png', '.avif'];
let rasterPhotoIndexCache = null;
let rasterPhotoIndexExpires = 0;

async function getRasterPhotoIndex() {
  if (rasterPhotoIndexCache && Date.now() < rasterPhotoIndexExpires) return rasterPhotoIndexCache;
  const dirs = [path.join(ROOT, 'public', 'img')];
  const byFilename = new Map();
  for (const dir of dirs) {
    try {
      const files = await fs.promises.readdir(dir, { withFileTypes: true });
      const rasterFiles = files.filter((entry) => entry.isFile() && RASTER_EXTENSIONS.includes(path.extname(entry.name).toLowerCase()))
        .sort((a, b) => {
          const rank = (name) => ({'.webp': 0, '.jpg': 1, '.jpeg': 2, '.png': 3, '.avif': 4}[path.extname(name).toLowerCase()] ?? 9);
          return rank(a.name) - rank(b.name) || a.name.localeCompare(b.name);
        });
      for (const entry of rasterFiles) {
        const lower = entry.name.toLowerCase();
        if (!byFilename.has(lower)) byFilename.set(lower, { name: entry.name, key: path.basename(entry.name, path.extname(entry.name)).toLowerCase(), fullPath: path.join(dir, entry.name) });
      }
    } catch (_) { /* An optional photo directory may not exist yet. */ }
  }
  rasterPhotoIndexCache = [...byFilename.values()].sort((a, b) => a.name.localeCompare(b.name));
  rasterPhotoIndexExpires = Date.now() + 2000;
  return rasterPhotoIndexCache;
}

function stablePhotoHash(value) {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

app.disable('x-powered-by');
app.set('view engine', 'ejs');
app.set('views', path.join(ROOT, 'views'));
app.use(helmet({
  contentSecurityPolicy: {
    directives: {
      defaultSrc: ["'self'"],
      baseUri: ["'self'"],
      objectSrc: ["'none'"],
      frameAncestors: ["'self'"],
      imgSrc: ["'self'", 'data:'],
      styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
      fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
      scriptSrc: ["'self'"],
      connectSrc: ["'self'"],
      upgradeInsecureRequests: null
    }
  },
  crossOriginEmbedderPolicy: false
}));
app.use(compression());

// Prefer PUBLIC_SITE_URL (for example https://birds.example.com) in production so sitemap
// and canonical URLs remain correct behind a reverse proxy or HTTPS terminator.
const getPublicBase = (req) => String(process.env.PUBLIC_SITE_URL || `${req.protocol}://${req.get('host')}`).trim().replace(/\/+$/, '');
const xmlEscape = (value) => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/\"/g, '&quot;').replace(/'/g, '&apos;');
app.get('/robots.txt', (req, res) => {
  const base = getPublicBase(req);
  res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
});
app.get('/sitemap.xml', (req, res) => {
  const base = getPublicBase(req);
  const paths = ['/', '/birds', '/learning-library', ...allPages.filter((page) => page.slug !== 'home').map((page) => `/${page.slug}`), ...species.map((bird) => `/species/${bird.slug}`), ...birdCatalogue.map((bird) => `/birds/${bird.slug}`), ...learningTopics.map((topic) => `/learn/${topic.slug}`)];
  const uniquePaths = [...new Set(paths)];
  const entries = uniquePaths.map((item) => `  <url><loc>${xmlEscape(`${base}${item}`)}</loc></url>`).join('\n');
  res.set('Cache-Control', 'public, max-age=3600');
  res.type('application/xml').send(`<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n${entries}\n</urlset>`);
});
// Photo-only resolver. Exact matching raster photos win; if one key is missing,
// use a deterministic photo from the locally available raster collection. SVGs are excluded.
app.get('/photo/:key', async (req, res) => {
  const key = String(req.params.key || '').toLowerCase().replace(/[^a-z0-9-]/g, '');
  if (!key) return res.status(404).type('text/plain').send('No photo key supplied.');
  const photos = await getRasterPhotoIndex();
  if (!photos.length) {
    res.set('Cache-Control', 'no-store');
    return res.status(404).type('text/plain').send('Photo unavailable.');
  }
  const matching = RASTER_EXTENSIONS.map((ext) => photos.find((photo) => photo.name.toLowerCase() === `${key}${ext}`)).find(Boolean);
  const selected = matching || photos[stablePhotoHash(key) % photos.length];
  res.set('Cache-Control', 'public, max-age=3600');
  return res.sendFile(selected.fullPath);
});

app.use(express.static(path.join(ROOT, 'public'), { maxAge: '1d', etag: true }));
app.use((req, res, next) => {
  res.locals.navGroups = navGroups;
  res.locals.siteName = 'The World of Birds';
  res.locals.species = species;
  res.locals.birdCatalogueCount = birdCatalogue.length;
  res.locals.learningTopicCount = learningTopics.length;
  res.locals.birdCatalogue = birdCatalogue;
  res.locals.speciesCatalogueCount = species.length;
  res.locals.educationalPageCount = allPages.length + Object.keys(speciesDetails).length + birdCatalogue.length + learningTopics.length + 2;
  res.locals.currentPath = req.path.replace(/\/$/, '') || '/';
  res.locals.publicSiteUrl = getPublicBase(req);
  res.locals.getRelated = (page) => (page.cards || []).slice(0, 3);
  next();
});

const pageBySlug = new Map(allPages.map((page) => [page.slug, page]));

app.get('/api/search', (req, res) => {
  const q = String(req.query.q || '').trim().toLowerCase();
  if (q.length < 2) return res.json([]);
  const topicResults = allPages.map((page) => {
    const pieces = [page.title, page.description, page.intro, ...(page.tags || [])];
    for (const section of page.sections || []) pieces.push(section.title, ...(section.paragraphs || []), ...(section.bullets || []));
    for (const card of page.cards || page.featured || []) pieces.push(card.title, card.text);
    if (page.species) for (const bird of page.species) pieces.push(bird.name, bird.scientific, bird.description, bird.range, bird.group);
    if (page.terms) for (const term of page.terms) pieces.push(term[0], term[1]);
    if (page.resourceItems) for (const resource of page.resourceItems) pieces.push(resource.name, resource.description, resource.type);
    const text = pieces.filter(Boolean).join(' ').toLowerCase();
    const index = text.indexOf(q);
    if (index < 0) return null;
    const source = page.intro || page.description || '';
    return { title: page.title, href: page.slug === 'home' ? '/' : `/${page.slug}`, description: source.length > 135 ? `${source.slice(0, 132).trim()}…` : source, score: index === 0 ? 1 : 2 };
  }).filter(Boolean);

  // Rank direct species spotlights ahead of general topic pages for bird-name queries.
  const speciesResults = species.map((bird) => {
    const detail = speciesDetails[bird.slug];
    if (!detail) return null;
    const searchable = [bird.name, bird.scientific, bird.description, bird.range, bird.group, bird.status, detail.intro, ...(detail.fieldMarks || [])].filter(Boolean).join(' ').toLowerCase();
    if (!searchable.includes(q)) return null;
    const startsWithName = `${bird.name} ${bird.scientific}`.toLowerCase().startsWith(q);
    const description = detail.intro || bird.description;
    return { title: `${bird.name} · Species spotlight`, href: `/species/${bird.slug}`, description: description.length > 135 ? `${description.slice(0, 132).trim()}…` : description, score: startsWithName ? 0 : 1 };
  }).filter(Boolean);

  const catalogueResults = birdCatalogue.filter((bird) => [bird.name, bird.scientific, bird.group, bird.range, bird.habitat, bird.diet].join(' ').toLowerCase().includes(q)).slice(0, 6).map((bird) => ({ title: `${bird.name} · Bird profile`, href: `/birds/${bird.slug}`, description: bird.summary, score: 0 }));
  const lessonResults = learningTopics.filter((topic) => `${topic.title} ${topic.summary} ${topic.category}`.toLowerCase().includes(q)).slice(0, 4).map((topic) => ({ title: `${topic.title} · Learning module`, href: `/learn/${topic.slug}`, description: topic.summary, score: 1 }));
  const results = [...catalogueResults, ...lessonResults, ...speciesResults, ...topicResults]
    .sort((a, b) => a.score - b.score || a.title.localeCompare(b.title))
    .slice(0, 7)
    .map(({ title, href, description }) => ({ title, href, description }));
  res.set('Cache-Control', 'no-store');
  res.json(results);
});

app.get('/', (req, res) => res.render('pages/home', { page: home, sitePages: allPages }));
app.get('/species/:slug', (req, res, next) => {
  const detail = speciesDetails[req.params.slug];
  const bird = species.find(item => item.slug === req.params.slug);
  if (!detail || !bird) return next();
  const page = {
    slug: `species-${req.params.slug}`,
    title: detail.title,
    shortTitle: detail.title,
    description: `${detail.title} (${detail.scientific}): habitat, identification, behaviour and conservation context.`,
    intro: detail.intro,
    eyebrow: `SPECIES SPOTLIGHT / ${detail.group}`,
    tags: [detail.group, detail.range, 'Species profile'],
    readingMinutes: 8,
    heroImage: bird.image,
    layout: 'species-detail'
  };
  res.render('pages/species-detail', { page, sitePages: allPages, species, glossary, detail, bird });
});

app.get('/birds', (req, res) => {
  const page = { slug: 'birds', title: 'Bird Species Catalogue', shortTitle: 'Bird catalogue', description: `Browse ${birdCatalogue.length} educational bird profiles with scientific names, broad ranges, habitat notes, diets and image slots.`, intro: 'A searchable global bird catalogue.', tags: ['Birds', 'Species', 'Taxonomy'], readingMinutes: 10 };
  const groups = [...new Set(birdCatalogue.map((bird) => bird.group))].sort();
  const regions = [...new Set(birdCatalogue.map((bird) => bird.range))].sort();
  res.render('pages/bird-catalog', { page, birds: birdCatalogue, groups, regions, sitePages: allPages, species, glossary });
});
app.get('/birds/:slug', (req, res, next) => {
  const bird = birdBySlug.get(req.params.slug);
  if (!bird) return next();
  const page = { slug: `bird-${bird.slug}`, title: `${bird.name} (${bird.scientific})`, shortTitle: bird.name, description: `${bird.name}: educational profile covering identification, habitat, diet, distribution and conservation context.`, intro: bird.summary, tags: [bird.group, bird.range, bird.habitat], readingMinutes: 7 };
  res.render('pages/bird-profile', { page, bird, sitePages: allPages, species, glossary });
});
app.get('/learning-library', (req, res) => {
  const page = { slug: 'learning-library', title: 'Bird Learning Library', shortTitle: 'Learning library', description: `${learningTopics.length} structured lessons about bird biology, ecology, behaviour, migration, field methods and conservation.`, intro: 'Structured study modules for curious readers and educators.', tags: ['Learning', 'Science', 'Education'], readingMinutes: 8 };
  res.render('pages/learning-library', { page, topics: learningTopics, categories: topicCategoryList, sitePages: allPages, species, glossary });
});
app.get('/learn/:slug', (req, res, next) => {
  const topic = topicBySlug.get(req.params.slug);
  if (!topic) return next();
  const page = { slug: `learn-${topic.slug}`, title: topic.metaTitle || topic.title, shortTitle: topic.title, description: topic.metaDescription || topic.summary, intro: topic.summary, tags: [topic.category, 'Learning module'], readingMinutes: topic.readingMinutes };
  res.render('pages/learning-topic', { page, topic, sitePages: allPages, species, glossary });
});

app.get('/:slug', (req, res, next) => {
  const page = pageBySlug.get(req.params.slug);
  if (!page || page.slug === 'home') return next();
  const template = page.layout === 'conservation' ? 'conservation'
    : page.layout === 'extinct' ? 'extinct'
    : page.layout === 'field-guide' ? 'field-guide'
    : page.layout === 'learning' ? 'learning'
    : page.layout === 'glossary' ? 'glossary'
    : page.layout === 'resources' ? 'resources'
    : page.layout === 'encyclopedia' ? 'encyclopedia'
    : page.layout === 'atlas' ? 'atlas'
    : page.layout === 'field-notebook' ? 'field-notebook'
    : page.layout === 'species-compare' ? 'species-compare'
    : page.layout === 'seasonal-calendar' ? 'seasonal-calendar'
    : page.layout === 'action-planner' ? 'action-planner'
    : page.slug === 'bird-science' ? 'bird-science'
    : 'topic';
  res.render(`pages/${template}`, { page, sitePages: allPages, species, glossary });
});
app.use((req, res) => {
  res.status(404).render('pages/not-found', { page: { slug: 'not-found', title: 'Page not found', shortTitle: 'Not found', description: 'The requested page was not found.', intro: 'This page may have moved or the address may be incorrect.', tags: [] }, sitePages: allPages });
});
app.use((err, req, res, next) => {
  console.error(`[${new Date().toISOString()}]`, err);
  res.status(500).send('Something went wrong while rendering this page. Check the server terminal for details.');
});

if (process.env.NODE_ENV !== 'production') {
  app.listen(PORT, () => {
    console.log(`\n  THE WORLD OF BIRDS is running`);
    console.log(`  Local:  http://localhost:${PORT}`);
    console.log(`  Pages:  ${allPages.length + Object.keys(speciesDetails).length + birdCatalogue.length + learningTopics.length + 2} total routes (${birdCatalogue.length} bird profiles + ${learningTopics.length} learning modules + existing education pages)`);
    console.log(`  Stop:   Ctrl + C\n`);
  });
}

module.exports = app;
