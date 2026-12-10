(() => {
  'use strict';
  const root = document.documentElement;
  const body = document.body;
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  // Single-theme release: keep the site in the lush forest-green light theme.
  root.dataset.theme = 'light';
  try { localStorage.removeItem('world-of-birds-theme'); } catch (_) { /* Storage can be disabled. */ }
  const themeToggle = $('#themeToggle');
  if (themeToggle) themeToggle.hidden = true;
  const metaTheme = $('meta[name="theme-color"]');
  if (metaTheme) metaTheme.setAttribute('content', '#f7f7f2');

  // One hamburger toggles the entire fixed sidebar; the sidebar never shrinks to an icon rail.
  const sidebar = $('#sidebar');
  const sidebarToggle = $('#sidebarMenuToggle');
  const scrim = $('#sidebarScrim');
  const isDesktopSidebar = () => window.matchMedia('(min-width: 901px)').matches;
  const getSavedSidebar = () => { try { return localStorage.getItem('world-of-birds-sidebar'); } catch (_) { return null; } };
  const saveSidebar = (state) => { try { localStorage.setItem('world-of-birds-sidebar', state); } catch (_) { /* Storage can be disabled. */ } };
  const syncSidebar = () => {
    const desktop = isDesktopSidebar();
    const desktopClosed = body.classList.contains('sidebar-hidden');
    const mobileOpen = body.classList.contains('mobile-nav-open');
    const isOpen = desktop ? !desktopClosed : mobileOpen;
    if (sidebarToggle) {
      sidebarToggle.setAttribute('aria-expanded', String(isOpen));
      sidebarToggle.setAttribute('aria-label', isOpen ? 'Close navigation sidebar' : 'Open navigation sidebar');
      sidebarToggle.setAttribute('title', isOpen ? 'Close navigation sidebar' : 'Open navigation sidebar');
    }
    if (sidebar) {
      sidebar.setAttribute('aria-hidden', String(!isOpen));
      if ('inert' in sidebar) sidebar.inert = !isOpen;
    }
    if (scrim) scrim.setAttribute('aria-hidden', String(desktop || !mobileOpen));
  };
  const closeMobileNav = () => {
    body.classList.remove('mobile-nav-open');
    syncSidebar();
  };
  const setDesktopSidebar = (closed, persist = false) => {
    body.classList.toggle('sidebar-hidden', Boolean(closed));
    if (persist) saveSidebar(closed ? 'closed' : 'open');
    syncSidebar();
  };
  const savedSidebar = getSavedSidebar();
  setDesktopSidebar(savedSidebar === 'closed' || savedSidebar === 'collapsed');
  if (!isDesktopSidebar()) body.classList.remove('sidebar-hidden');
  syncSidebar();
  sidebarToggle?.addEventListener('click', () => {
    if (isDesktopSidebar()) {
      setDesktopSidebar(!body.classList.contains('sidebar-hidden'), true);
    } else {
      body.classList.toggle('mobile-nav-open');
      syncSidebar();
    }
  });
  scrim?.addEventListener('click', closeMobileNav);
  $$('.side-link').forEach((link) => link.addEventListener('click', closeMobileNav));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileNav();
  });
  let wasDesktopSidebar = isDesktopSidebar();
  window.addEventListener('resize', () => {
    const nowDesktop = isDesktopSidebar();
    if (nowDesktop !== wasDesktopSidebar) {
      body.classList.remove('mobile-nav-open');
      if (nowDesktop) {
        const saved = getSavedSidebar();
        body.classList.toggle('sidebar-hidden', saved === 'closed' || saved === 'collapsed');
      } else {
        body.classList.remove('sidebar-hidden');
      }
      wasDesktopSidebar = nowDesktop;
    }
    syncSidebar();
  });

  // Accessible top-bar dropdowns.
  const menuButtons = $$('[data-menu-toggle]');
  const closeMenus = (exceptId = '') => {
    menuButtons.forEach((button) => {
      const id = button.getAttribute('data-menu-toggle');
      const panel = document.getElementById(id);
      if (!panel || id === exceptId) return;
      panel.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    });
  };
  menuButtons.forEach((button) => button.addEventListener('click', (event) => {
    event.stopPropagation();
    const id = button.getAttribute('data-menu-toggle');
    const panel = document.getElementById(id);
    if (!panel) return;
    const willOpen = panel.hidden;
    closeMenus(willOpen ? id : '');
    panel.hidden = !willOpen;
    button.setAttribute('aria-expanded', String(willOpen));
  }));
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.top-menu-wrap')) closeMenus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenus();
  });

  // Photo-only image handling. The server resolves each key to a raster photograph.
  // Missing files are hidden quietly; internal filenames and folder paths are never shown.
  const imageQueue = $$('img[data-local-image]');
  const localNameFor = (img) => {
    const raw = (img.dataset.localImage || '').toLowerCase();
    return raw.replace(/[^a-z0-9-]/g, '') || 'bird-placeholder';
  };
  const hideUnavailablePhoto = (img) => {
    img.classList.add('local-photo-unavailable');
    img.classList.remove('bird-image-loaded', 'local-photo', 'local-photo-fallback');
    img.dataset.loadedImageType = 'unavailable';
    img.removeAttribute('src');
    if (img.dataset.originalAlt) img.alt = '';
    img.setAttribute('aria-hidden', 'true');

    // Collapse the complete image frame, not only the broken <img>. This avoids
    // oversized blank colour blocks across article, profile, catalogue and home pages.
    const frame = img.closest('.article-hero-figure, .science-hero-image, .hero-image-frame, .home-feature-image, .highlight-image, .feature-image, .catalog-bird-image, .species-profile-image, .field-bird-image, .species-detail-art, .bird-profile-hero figure');
    frame?.classList.add('photo-frame-unavailable');
    const heroLayout = img.closest('.article-heading-row, .science-hero, .home-hero, .species-detail-hero, .bird-profile-hero');
    heroLayout?.classList.add('photo-layout-without-image');
    if (img.closest('.home-hero-art')) img.closest('.home-hero-art').classList.add('photo-frame-unavailable');
    const featureCard = img.closest('.feature-card');
    if (featureCard) { featureCard.classList.remove('has-image'); featureCard.classList.add('text-card'); }
    const imageCard = img.closest('.species-profile-card, .field-species-card, .catalog-bird-card');
    imageCard?.classList.add('photo-missing');
  };
  const markPhotoLoaded = (img) => {
    if (!img.naturalWidth) return;
    img.classList.remove('local-photo-unavailable', 'local-photo-fallback');
    img.classList.add('bird-image-loaded', 'local-photo');
    img.dataset.loadedImageType = 'local-photo';
    img.removeAttribute('aria-hidden');
    if (img.dataset.originalAlt) img.alt = img.dataset.originalAlt;
  };
  const prepareLocalImage = (img) => {
    if (img.dataset.localStarted === 'true') return;
    img.dataset.localStarted = 'true';
    const photoUrl = `/photo/${encodeURIComponent(localNameFor(img))}`;
    img.addEventListener('error', () => hideUnavailablePhoto(img), { once: true });
    img.addEventListener('load', () => markPhotoLoaded(img), { once: true });
    if (!String(img.getAttribute('src') || '').startsWith('/photo/')) img.src = photoUrl;
    if (img.complete) {
      if (img.naturalWidth > 0) markPhotoLoaded(img);
      else hideUnavailablePhoto(img);
    }
  };
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { prepareLocalImage(entry.target); observer.unobserve(entry.target); }
      });
    }, { rootMargin: '250px 0px' });
    imageQueue.forEach((img) => {
      if (img.loading === 'eager' || img.fetchPriority === 'high') prepareLocalImage(img);
      else imageObserver.observe(img);
    });
  } else imageQueue.forEach(prepareLocalImage);

  // Gentle reveal animation, respecting browser and operating-system preferences.
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && 'IntersectionObserver' in window) {
    body.classList.add('js-ready');
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -28px 0px' });
    $$('[data-reveal]').forEach((node) => revealObserver.observe(node));
  } else {
    $$('[data-reveal]').forEach((node) => node.classList.add('is-visible'));
  }

  // Reading-progress indicator and active article table of contents.
  const progress = $('#readingProgress');
  let scrollTicking = false;
  const updateScrollState = () => {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
    if (progress) progress.style.width = `${ratio * 100}%`;
    scrollTicking = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollTicking) {
      window.requestAnimationFrame(updateScrollState);
      scrollTicking = true;
    }
  }, { passive: true });
  updateScrollState();

  const tocLinks = $$('.article-toc nav a[href^="#"]');
  const tocSections = tocLinks.map((link) => document.getElementById(decodeURIComponent(link.hash.slice(1)))).filter(Boolean);
  if ('IntersectionObserver' in window && tocSections.length) {
    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        tocLinks.forEach((link) => link.classList.toggle('toc-active', link.hash === `#${entry.target.id}`));
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    tocSections.forEach((section) => tocObserver.observe(section));
  }

  // Global search queries a small in-memory index exposed by the server.
  const searchInput = $('#globalSearch');
  const searchWrap = $('.global-search-wrap');
  const searchResults = $('#globalSearchResults');
  const searchShortcut = $('.search-box kbd');
  if (searchShortcut) {
    const platform = navigator.userAgentData?.platform || navigator.platform || '';
    searchShortcut.textContent = /Mac|iPhone|iPad|iPod/i.test(platform) ? '⌘ K' : 'CTRL K';
  }
  let activeSearchRequest = 0;
  let searchTimer;
  const clearSearch = () => { if (searchResults) { searchResults.hidden = true; searchResults.replaceChildren(); } };
  const renderSearch = (items) => {
    if (!searchResults) return;
    searchResults.replaceChildren();
    if (!items.length) {
      const empty = document.createElement('div');
      empty.className = 'search-empty';
      empty.textContent = 'No matching pages. Try another term.';
      searchResults.appendChild(empty);
      searchResults.hidden = false;
      return;
    }
    items.forEach((item) => {
      const link = document.createElement('a');
      link.className = 'search-result';
      link.href = item.href;
      link.setAttribute('role', 'option');
      const title = document.createElement('strong');
      title.textContent = item.title;
      const detail = document.createElement('span');
      detail.textContent = item.description || 'Open this topic';
      link.append(title, detail);
      searchResults.appendChild(link);
    });
    searchResults.hidden = false;
  };
  const runSearch = async () => {
    const q = (searchInput?.value || '').trim();
    const requestId = ++activeSearchRequest;
    if (q.length < 2) { clearSearch(); return; }
    if (searchResults) {
      searchResults.hidden = false;
      searchResults.innerHTML = '<div class="search-empty">Searching the field guide…</div>';
    }
    try {
      const response = await fetch(`/api/search?q=${encodeURIComponent(q)}`, { headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Search request failed');
      const items = await response.json();
      if (requestId === activeSearchRequest) renderSearch(items);
    } catch (_) {
      if (requestId === activeSearchRequest && searchResults) {
        searchResults.innerHTML = '<div class="search-empty">Search is unavailable. Use the navigation to browse topics.</div>';
        searchResults.hidden = false;
      }
    }
  };
  searchInput?.addEventListener('focus', () => searchWrap?.classList.add('search-active'));
  searchInput?.addEventListener('input', () => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(runSearch, 160);
  });
  searchInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') { clearSearch(); searchInput.blur(); searchWrap?.classList.remove('search-active'); }
    if (event.key === 'Enter' && searchResults && !searchResults.hidden) {
      const firstResult = $('a.search-result', searchResults);
      if (firstResult) window.location.href = firstResult.href;
    }
  });
  document.addEventListener('click', (event) => {
    if (!event.target.closest('.global-search-wrap')) {
      clearSearch();
      searchWrap?.classList.remove('search-active');
    }
  });
  document.addEventListener('keydown', (event) => {
    const isShortcut = (event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k';
    if (isShortcut) {
      event.preventDefault();
      searchWrap?.classList.add('search-active');
      searchInput?.focus();
    }
  });

  // Reusable live filtering for field guide cards, the species index and glossary.
  const wireFilter = ({ inputId, itemSelector, emptyId, countId, countLabel }) => {
    const input = document.getElementById(inputId);
    const items = $$(itemSelector);
    const empty = emptyId ? document.getElementById(emptyId) : null;
    const count = countId ? document.getElementById(countId) : null;
    if (!input || !items.length) return;
    const filter = () => {
      const q = input.value.trim().toLowerCase();
      let visible = 0;
      items.forEach((item) => {
        const text = (item.dataset.searchText || item.textContent || '').toLowerCase();
        const match = !q || text.includes(q);
        item.hidden = !match;
        if (match) visible += 1;
      });
      if (empty) empty.hidden = visible !== 0;
      if (count) count.textContent = countLabel(visible, items.length, q);
    };
    input.addEventListener('input', filter);
    filter();
  };
  wireFilter({
    inputId: 'fieldSpeciesSearch', itemSelector: '[data-species-card]', emptyId: 'fieldEmptyState', countId: 'fieldSpeciesCount',
    countLabel: (visible, total, q) => q ? `${visible} of ${total} species profiles match “${q}”.` : `Showing ${total} representative birds from the encyclopedia.`
  });
  wireFilter({
    inputId: 'speciesSearch', itemSelector: '[data-species-profile]', emptyId: 'speciesNoResults', countId: 'speciesResultMeta',
    countLabel: (visible, total, q) => q ? `${visible} of ${total} profiles match “${q}”.` : `${total} representative profiles`
  });
  wireFilter({
    inputId: 'glossarySearch', itemSelector: '[data-glossary-term]', emptyId: 'glossaryEmpty', countId: 'glossaryCount',
    countLabel: (visible, total, q) => q ? `${visible} of ${total} terms match “${q}”.` : `${total} field terms`
  });

  // Quiz scoring is local to this page; choices are not sent to a server.
  const quizForm = $('#quizForm');
  const quizReset = $('#quizReset');
  const quizQuestions = $$('[data-quiz-question]');
  const quizProgressText = $('#quizProgressText');
  const quizProgressBar = $('#quizProgressBar');
  const quizFinalScore = $('#quizFinalScore');
  const refreshQuizProgress = () => {
    const answered = quizQuestions.filter((question) => $('input[type="radio"]:checked', question)).length;
    if (quizProgressText) quizProgressText.textContent = `${answered} / ${quizQuestions.length}`;
    if (quizProgressBar) quizProgressBar.style.width = `${quizQuestions.length ? (answered / quizQuestions.length) * 100 : 0}%`;
  };
  quizQuestions.forEach((question) => $$('input[type="radio"]', question).forEach((input) => input.addEventListener('change', refreshQuizProgress)));
  quizForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    let score = 0;
    let answered = 0;
    quizQuestions.forEach((question) => {
      question.classList.remove('is-correct', 'is-wrong');
      const chosen = $('input[type="radio"]:checked', question);
      const answerIndex = Number(question.dataset.answer);
      const options = $$('.quiz-option', question);
      options.forEach((option) => option.classList.remove('is-answer', 'is-wrong-selected'));
      const feedback = $('.quiz-feedback', question);
      if (!chosen) {
        if (feedback) { feedback.hidden = false; feedback.textContent = 'Not answered yet. Choose an option and check again.'; }
        return;
      }
      answered += 1;
      const correct = Number(chosen.value) === answerIndex;
      if (correct) { score += 1; question.classList.add('is-correct'); }
      else { question.classList.add('is-wrong'); chosen.closest('.quiz-option')?.classList.add('is-wrong-selected'); }
      options[answerIndex]?.classList.add('is-answer');
      if (feedback) {
        feedback.hidden = false;
        const status = document.createElement('strong');
        status.textContent = correct ? 'Correct. ' : 'Review. ';
        feedback.replaceChildren(status, document.createTextNode(question.dataset.explanation || 'Review the related article for more context.'));
      }
    });
    if (quizFinalScore) quizFinalScore.textContent = `${score} / ${quizQuestions.length} correct${answered < quizQuestions.length ? ` · ${quizQuestions.length - answered} unanswered` : ''}`;
    refreshQuizProgress();
  });
  quizReset?.addEventListener('click', () => {
    quizQuestions.forEach((question) => {
      question.classList.remove('is-correct', 'is-wrong');
      $$('input[type="radio"]', question).forEach((input) => { input.checked = false; });
      $$('.quiz-option', question).forEach((option) => option.classList.remove('is-answer', 'is-wrong-selected'));
      const feedback = $('.quiz-feedback', question);
      if (feedback) { feedback.hidden = true; feedback.textContent = ''; }
    });
    if (quizFinalScore) quizFinalScore.textContent = '';
    refreshQuizProgress();
  });
  refreshQuizProgress();

  // Field notebook: entries remain in this browser and can be exported by the visitor.
  const noteForm = $('#fieldNoteForm');
  if (noteForm) {
    const NOTE_KEY = 'world-of-birds-observations-v1';
    const noteFeedback = $('#noteFeedback');
    const noteList = $('#noteRecordList');
    const noteCount = $('#noteRecordCount');
    const noteFilter = $('#noteFilter');
    const readNotes = () => {
      try {
        const value = JSON.parse(localStorage.getItem(NOTE_KEY) || '[]');
        return Array.isArray(value) ? value.filter(item => item && typeof item === 'object' && item.id) : [];
      } catch (_) { return []; }
    };
    const writeNotes = (items) => {
      try { localStorage.setItem(NOTE_KEY, JSON.stringify(items)); return true; }
      catch (_) { if (noteFeedback) noteFeedback.textContent = 'Browser storage is unavailable. Your new note could not be saved; try enabling site storage or export notes from another supported browser.'; return false; }
    };
    const dateInput = $('#noteDate');
    const localDateValue = () => { const now = new Date(); return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10); };
    if (dateInput && !dateInput.value) dateInput.value = localDateValue();
    const makeText = (tag, className, value) => {
      const node = document.createElement(tag);
      if (className) node.className = className;
      node.textContent = value == null ? '' : String(value);
      return node;
    };
    const renderNotes = () => {
      const all = readNotes().sort((a, b) => `${b.date || ''} ${b.time || ''}`.localeCompare(`${a.date || ''} ${a.time || ''}`));
      const query = (noteFilter?.value || '').trim().toLowerCase();
      const filtered = all.filter(item => [item.species,item.location,item.habitat,item.behaviour,item.notes,item.confidence].some(value => String(value || '').toLowerCase().includes(query)));
      if (noteCount) noteCount.textContent = `${all.length} saved observation${all.length === 1 ? '' : 's'}${query ? ` · ${filtered.length} match your filter` : ''}`;
      if (!noteList) return;
      noteList.replaceChildren();
      if (!filtered.length) {
        const empty = document.createElement('div');
        empty.className = 'notebook-empty-state';
        empty.append(makeText('span', '', query ? '⌕' : '✳'), makeText('h3', '', query ? 'No matching notes' : (all.length ? 'No observations match' : 'Your notebook is ready')), makeText('p', '', query ? 'Try a shorter filter or clear the search.' : (all.length ? 'Clear the filter to see all saved observations.' : 'Save an observation to start building a personal field record.')));
        noteList.append(empty);
        return;
      }
      filtered.forEach(item => {
        const card = document.createElement('article'); card.className = 'notebook-record-card';
        const top = document.createElement('div'); top.className = 'notebook-record-top';
        const titleWrap = document.createElement('div'); titleWrap.append(makeText('h3', '', item.species || 'Unspecified bird'), makeText('p', 'notebook-record-place', [item.location, item.habitat].filter(Boolean).join(' · ') || 'Location not specified'));
        const meta = document.createElement('div'); meta.className = 'notebook-record-meta'; meta.append(makeText('span', 'notebook-record-date', [item.date, item.time].filter(Boolean).join(' · ')), makeText('span', 'notebook-confidence', item.confidence || 'Confidence not set'));
        top.append(titleWrap, meta); card.append(top);
        const facts = document.createElement('div'); facts.className = 'notebook-record-facts';
        facts.append(makeText('span', '', `${item.count || 1} individual${Number(item.count || 1) === 1 ? '' : 's'}`), makeText('span', '', item.behaviour || 'Behaviour not noted'));
        card.append(facts);
        if (item.notes) card.append(makeText('p', 'notebook-record-notes', item.notes));
        const footer = document.createElement('div'); footer.className = 'notebook-record-bottom'; footer.append(makeText('span', '', `Reference: ${item.id.slice(-6)}`));
        const remove = makeText('button', 'notebook-delete', 'Delete note'); remove.type = 'button'; remove.dataset.deleteNote = item.id; footer.append(remove); card.append(footer); noteList.append(card);
      });
    };
    noteForm.addEventListener('submit', event => {
      event.preventDefault();
      const data = new FormData(noteForm);
      const count = Math.max(1, Number(data.get('count')) || 1);
      const entry = {
        id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : `note-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        date: String(data.get('date') || ''), time: String(data.get('time') || ''), species: String(data.get('species') || '').trim(),
        count, confidence: String(data.get('confidence') || ''), location: String(data.get('location') || '').trim(),
        habitat: String(data.get('habitat') || ''), behaviour: String(data.get('behaviour') || ''), notes: String(data.get('notes') || '').trim()
      };
      if (!entry.species) { if (noteFeedback) noteFeedback.textContent = 'Enter a species name or a careful provisional identification.'; return; }
      const notes = readNotes(); notes.push(entry);
      if (writeNotes(notes)) { if (noteFeedback) noteFeedback.textContent = 'Observation saved locally in this browser.'; noteForm.reset(); if (dateInput) dateInput.value = localDateValue(); const countInput = $('input[name="count"]', noteForm); if (countInput) countInput.value = '1'; renderNotes(); }
    });
    $('#noteReset')?.addEventListener('click', () => { if (noteFeedback) noteFeedback.textContent = ''; });
    noteForm.addEventListener('reset', () => { window.setTimeout(() => { if (dateInput) dateInput.value = localDateValue(); }, 0); });
    noteFilter?.addEventListener('input', renderNotes);
    noteList?.addEventListener('click', event => {
      const target = event.target.closest('[data-delete-note]'); if (!target) return;
      const next = readNotes().filter(item => item.id !== target.dataset.deleteNote);
      if (writeNotes(next)) { if (noteFeedback) noteFeedback.textContent = 'Observation deleted.'; renderNotes(); }
    });
    $('#clearNotes')?.addEventListener('click', () => {
      const existing = readNotes(); if (!existing.length) { if (noteFeedback) noteFeedback.textContent = 'There are no saved notes to clear.'; return; }
      if (!window.confirm(`Delete all ${existing.length} saved field notes from this browser? Export a backup first if needed.`)) return;
      if (writeNotes([])) { if (noteFeedback) noteFeedback.textContent = 'All local field notes cleared.'; renderNotes(); }
    });
    $('#exportNotes')?.addEventListener('click', () => {
      const items = readNotes();
      if (!items.length) { if (noteFeedback) noteFeedback.textContent = 'Save at least one observation before exporting.'; return; }
      const columns = ['date','time','species','count','confidence','location','habitat','behaviour','notes'];
      const safeCell = value => {
        let text = String(value == null ? '' : value).replace(/\r?\n/g, ' ');
        if (/^[=+\-@\t]/.test(text)) text = `'${text}`;
        return `"${text.replace(/"/g, '""')}"`;
      };
      const csv = [columns.map(safeCell).join(','), ...items.map(item => columns.map(col => safeCell(item[col])).join(','))].join('\r\n');
      const url = URL.createObjectURL(new Blob(['\uFEFF', csv], { type: 'text/csv;charset=utf-8;' }));
      const link = document.createElement('a'); link.href = url; link.download = `bird-field-notes-${new Date().toISOString().slice(0,10)}.csv`; document.body.append(link); link.click(); link.remove(); URL.revokeObjectURL(url);
      if (noteFeedback) noteFeedback.textContent = `${items.length} observation${items.length === 1 ? '' : 's'} exported as CSV.`;
    });
    renderNotes();
  }

  // Species comparison: render text-safe cards from the server-curated species collection.
  const compareDataEl = $('#speciesCompareData');
  if (compareDataEl) {
    let compareSpecies = [];
    try { compareSpecies = JSON.parse(compareDataEl.textContent || '[]'); } catch (_) { compareSpecies = []; }
    const selectA = $('#compareBirdA'); const selectB = $('#compareBirdB'); const output = $('#compareOutput');
    const safeNode = (tag, cls, text) => { const el = document.createElement(tag); if (cls) el.className = cls; el.textContent = text == null ? '' : String(text); return el; };
    const renderCompareCard = bird => {
      const article = document.createElement('article'); article.className = 'compare-bird-card';
      const top = document.createElement('div'); top.className = 'compare-bird-card-top';
      top.append(safeNode('span','compare-bird-group',bird.group || 'Group not supplied'), safeNode('span','compare-bird-range',bird.range || 'Range not supplied'));
      const title = safeNode('h3','',bird.name); const sci = safeNode('p','compare-scientific',bird.scientific || 'Scientific name not supplied');
      const description = safeNode('p','compare-description',bird.description || 'Description not supplied.');
      const facts = document.createElement('dl'); facts.className = 'compare-facts';
      [['Conservation note',bird.status || 'Not supplied'],['Geographic range',bird.range || 'Not supplied'],['Broad group',bird.group || 'Not supplied']].forEach(([term,value]) => { const wrap = document.createElement('div'); wrap.append(safeNode('dt','',term), safeNode('dd','',value)); facts.append(wrap); });
      const link = safeNode('a','primary-cta compare-profile-link','Read species profile ↗'); link.href = `/species/${encodeURIComponent(bird.slug)}`;
      const source = safeNode('a','compare-source-link','Check source record ↗'); source.href = bird.source || '/resources'; source.target = '_blank'; source.rel = 'noopener noreferrer';
      article.append(top,title,sci,description,facts,link,source); return article;
    };
    const renderCompare = () => {
      if (!output || !selectA || !selectB) return;
      const first = compareSpecies.find(item => item.slug === selectA.value); const second = compareSpecies.find(item => item.slug === selectB.value);
      output.replaceChildren();
      if (!first || !second) { output.append(safeNode('p','compare-placeholder','The selected species could not be found. Refresh this page and try again.')); return; }
      if (first.slug === second.slug) { output.append(safeNode('p','compare-notice','You selected the same bird twice. Choose a different species for a more useful comparison.')); return; }
      output.append(renderCompareCard(first), renderCompareCard(second));
    };
    $('#compareRun')?.addEventListener('click', renderCompare); selectA?.addEventListener('change', renderCompare); selectB?.addEventListener('change', renderCompare); renderCompare();
  }

  // Seasonal calendar: prompt season shifts according to the selected hemisphere.
  const calendar = $('.calendar-tool');
  if (calendar) {
    const monthSelect = $('#calendarMonth'); const summary = $('#calendarMonthSummary'); const cards = $$('[data-season-card]', calendar); let hemisphere = 'north';
    const monthNames = ['January','February','March','April','May','June','July','August','September','October','November','December'];
    const refreshCalendar = () => {
      const month = Number(monthSelect?.value || 0); let current = null;
      cards.forEach(card => {
        const key = (hemisphere === 'north' ? card.dataset.northKey : card.dataset.southKey).split(',').map(Number);
        const active = key.includes(month); card.classList.toggle('is-current', active);
        const months = card.querySelector('[data-season-months]'); if (months) months.textContent = hemisphere === 'north' ? card.dataset.northMonths : card.dataset.southMonths;
        if (active) current = card;
      });
      if (summary) summary.textContent = current ? `${monthNames[month]} falls in ${current.dataset.seasonName} for the ${hemisphere === 'north' ? 'Northern' : 'Southern'} hemisphere. ${current.dataset.prompt}` : 'Use a regional checklist to plan an observation for this month.';
    };
    $$('[data-hemisphere]', calendar).forEach(button => button.addEventListener('click', () => {
      hemisphere = button.dataset.hemisphere === 'south' ? 'south' : 'north';
      $$('[data-hemisphere]', calendar).forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); }); refreshCalendar();
    }));
    if (monthSelect) monthSelect.value = String(new Date().getMonth());
    monthSelect?.addEventListener('change', refreshCalendar); refreshCalendar();
  }

  // Conservation action checklist: saved locally on this browser; no form submission.
  const actionList = $('#conservationActionChecklist');
  if (actionList) {
    const ACTION_KEY = 'world-of-birds-action-plan-v1';
    const checks = $$('[data-action-check]', actionList); const progressNumber = $('#actionProgressNumber'); const progressBar = $('#actionProgressBar'); const caption = $('#actionProgressCaption'); const saveStatus = $('#actionSaveStatus');
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(ACTION_KEY) || '{}') || {}; } catch (_) { saved = {}; }
    const refreshActionProgress = (save = true) => {
      const complete = checks.filter(item => item.checked).length; const total = checks.length; const percent = total ? (complete / total) * 100 : 0;
      if (progressNumber) progressNumber.textContent = `${complete} / ${total}`;
      if (progressBar) progressBar.style.width = `${percent}%`;
      if (caption) caption.textContent = complete === total ? 'Checklist complete — review what changed and keep monitoring.' : complete === 0 ? 'A first step is still progress.' : `${total - complete} action${total - complete === 1 ? '' : 's'} left to consider.`;
      checks.forEach(item => item.closest('.action-check-item')?.classList.toggle('is-complete',item.checked));
      if (save) {
        try { localStorage.setItem(ACTION_KEY, JSON.stringify(Object.fromEntries(checks.map(item => [item.dataset.actionCheck,item.checked])))); if (saveStatus) saveStatus.textContent = 'Progress saved in this browser only.'; }
        catch (_) { if (saveStatus) saveStatus.textContent = 'Browser storage is unavailable; your progress may not persist after you leave this page.'; }
      }
    };
    checks.forEach(item => { item.checked = Boolean(saved[item.dataset.actionCheck]); item.addEventListener('change', () => refreshActionProgress(true)); });
    $('#resetActionPlan')?.addEventListener('click', () => { checks.forEach(item => { item.checked = false; }); refreshActionProgress(true); if (saveStatus) saveStatus.textContent = 'Checklist reset and saved locally.'; });
    refreshActionProgress(false);
  }
})();

// Filters for the expanded bird catalogue and modular learning library.
(() => {
  const birdSearch = document.getElementById('bird-search');
  const birdGroup = document.getElementById('bird-group');
  const birdRegion = document.getElementById('bird-region');
  const birdCards = Array.from(document.querySelectorAll('[data-bird-card]'));
  const birdCount = document.getElementById('bird-result-count');
  const birdEmpty = document.getElementById('bird-no-results');
  const filterBirds = () => {
    const query = (birdSearch?.value || '').trim().toLowerCase();
    const group = birdGroup?.value || '';
    const region = birdRegion?.value || '';
    let visible = 0;
    birdCards.forEach((card) => {
      const show = (!query || card.dataset.name.includes(query)) && (!group || card.dataset.group === group) && (!region || card.dataset.region === region);
      card.hidden = !show;
      if (show) visible++;
    });
    if (birdCount) birdCount.textContent = `${visible} of ${birdCards.length} birds shown`;
    if (birdEmpty) birdEmpty.hidden = visible > 0;
  };
  [birdSearch, birdGroup, birdRegion].filter(Boolean).forEach((el) => el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', filterBirds));

  const topicSearch = document.getElementById('topic-search');
  const topicCategory = document.getElementById('topic-category');
  const topicCards = Array.from(document.querySelectorAll('[data-topic-card]'));
  const topicEmpty = document.getElementById('topic-no-results');
  const filterTopics = () => {
    const query = (topicSearch?.value || '').trim().toLowerCase();
    const category = topicCategory?.value || '';
    let visible = 0;
    topicCards.forEach((card) => {
      const show = (!query || card.dataset.search.includes(query)) && (!category || card.dataset.category === category);
      card.hidden = !show;
      if (show) visible++;
    });
    if (topicEmpty) topicEmpty.hidden = visible > 0;
  };
  [topicSearch, topicCategory].filter(Boolean).forEach((el) => el.addEventListener(el.tagName === 'INPUT' ? 'input' : 'change', filterTopics));
})();

// Sticky topbar gains a subtle shadow once the page scrolls, for depth.
(() => {
  const topbar = document.querySelector('.topbar');
  if (!topbar) return;
  const onScroll = () => {
    if (window.scrollY > 6) topbar.classList.add('is-scrolled');
    else topbar.classList.remove('is-scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Friendly, front-end-only newsletter sign-up confirmation (no data leaves the browser).
(() => {
  const form = document.getElementById('newsletterForm');
  const feedback = document.getElementById('newsletterFeedback');
  if (!form || !feedback) return;
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const email = document.getElementById('newsletterEmail');
    if (!email || !email.checkValidity()) { email?.reportValidity(); return; }
    feedback.textContent = `Thanks — we'll send field notes to ${email.value}.`;
    feedback.classList.add('is-shown');
    form.querySelector('button').disabled = true;
    email.value = '';
  });
})();
