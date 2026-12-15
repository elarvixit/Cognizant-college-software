// Builds every page in src/pages.js into a standalone HTML file in ../website.
// Usage (from the repository root): node source/build.js
const fs = require('fs');
const path = require('path');
const { layout } = require('./src/layout');
const pages = require('./src/pages');

const OUT = path.join(__dirname, '..', 'website');

for (const p of pages) {
  fs.writeFileSync(path.join(OUT, p.file), layout(p));
  console.log('built', p.file);
}

// Aurora / bento landing page (standalone design, own CSS and JS) is the homepage.
// The previous homepage design is kept on the old-design branch.
const landing = require('./src/landing').html();
fs.writeFileSync(path.join(OUT, 'index.html'), landing);
fs.writeFileSync(path.join(OUT, 'landing.html'), landing);
console.log('built index.html and landing.html (new design)');
