'use strict';

const fs = require('node:fs');
const path = require('node:path');

const templatesRoot = path.join(__dirname, '..', 'views');
const templates = [];
function collect(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) collect(fullPath);
    else if (entry.isFile() && entry.name.endsWith('.ejs')) templates.push(fullPath);
  }
}
collect(templatesRoot);

const errors = [];
for (const file of templates) {
  const source = fs.readFileSync(file, 'utf8');
  const token = /<%([=-]?)([\s\S]*?)%>/g;
  let match;
  let compiledBody = '';
  while ((match = token.exec(source)) !== null) {
    const type = match[1];
    const code = match[2];
    if (type === '=') compiledBody += `__append(__escape(${code}));\n`;
    else if (type === '-') compiledBody += `__append(${code});\n`;
    else compiledBody += `${code}\n`;
  }
  try {
    // Compile, but do not execute, the generated JavaScript. HTML outside EJS tags is static text.
    // `with` is used only to emulate EJS's template-local lookup during this syntax check.
    new Function('locals', '__append', '__escape', `with (locals) {\n${compiledBody}\n}`);
  } catch (error) {
    errors.push(`${path.relative(templatesRoot, file)}: ${error.message}`);
  }
}

if (errors.length) {
  console.error('\nTemplate syntax check failed:');
  errors.forEach((error) => console.error(` - ${error}`));
  process.exitCode = 1;
} else {
  console.log(`Template syntax check passed: ${templates.length} EJS templates parsed.`);
}
