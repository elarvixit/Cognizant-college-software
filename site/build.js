// Builds every page in src/pages.js into a standalone HTML file in this folder.
// Usage: node build.js
const fs = require('fs');
const path = require('path');
const { layout } = require('./src/layout');
const pages = require('./src/pages');

for (const p of pages) {
  fs.writeFileSync(path.join(__dirname, p.file), layout(p));
  console.log('built', p.file);
}
