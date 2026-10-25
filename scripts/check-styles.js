'use strict';

const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const cssPath = path.join(root, 'public', 'css', 'styles.css');
const css = fs.readFileSync(cssPath, 'utf8');
const errors = [];
const fail = (message) => errors.push(message);

// Validate delimiter balance while skipping CSS comments and quoted strings.
const stack = [];
let quote = '';
let comment = false;
for (let i = 0; i < css.length; i++) {
  const ch = css[i];
  const next = css[i + 1];
  if (comment) {
    if (ch === '*' && next === '/') { comment = false; i++; }
    continue;
  }
  if (quote) {
    if (ch === '\\') { i++; continue; }
    if (ch === quote) quote = '';
    continue;
  }
  if (ch === '/' && next === '*') { comment = true; i++; continue; }
  if (ch === '"' || ch === "'") { quote = ch; continue; }
  if ('{(['.includes(ch)) stack.push({ ch, index: i });
  if ('})]'.includes(ch)) {
    const expected = { '}': '{', ')': '(', ']': '[' }[ch];
    const item = stack.pop();
    if (!item || item.ch !== expected) { fail(`Unbalanced CSS delimiter "${ch}" near character ${i}.`); break; }
  }
}
if (comment) fail('CSS ends inside a comment.');
if (quote) fail('CSS ends inside a quoted string.');
if (stack.length) fail(`CSS has ${stack.length} unclosed delimiter(s); last opened at character ${stack[stack.length - 1].index}.`);

for (const selector of [
  '.page-frame.page-frame--massive', '.sidebar-hidden .sidebar', '.mobile-nav-open .sidebar',
  '.compact-browse-wrap', '.footer-stat-strip', '.bird-science-page', '.science-reading-layout', '.topbar-nav'
]) {
  if (!css.includes(selector)) fail(`Required layout selector missing: ${selector}`);
}

const head = fs.readFileSync(path.join(root, 'views', 'partials', 'head.ejs'), 'utf8');
const menuIds = [...head.matchAll(/data-menu-toggle="([^"]+)"/g)].map((match) => match[1]);
for (const id of menuIds) {
  if (!head.includes(`id="${id}"`)) fail(`Top-bar menu button references a missing panel: ${id}`);
}
const js = fs.readFileSync(path.join(root, 'public', 'js', 'main.js'), 'utf8');
if (!head.includes('id="sidebar"') || !head.includes('id="sidebarMenuToggle"') || !head.includes('id="sidebarScrim"')) fail('Shared sidebar markup is missing a required hook.');
for (const className of ['sidebar-hidden', 'mobile-nav-open']) {
  if (!js.includes(className) || !css.includes(className)) fail(`Sidebar state "${className}" is not synchronised across JavaScript and CSS.`);
}

if (errors.length) {
  console.error('\nStyle/navigation sync check failed:');
  errors.forEach((error) => console.error(` - ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Style/navigation sync check passed: CSS delimiters balanced; ${menuIds.length} top-bar menu panels and responsive sidebar state hooks checked.`);
}
