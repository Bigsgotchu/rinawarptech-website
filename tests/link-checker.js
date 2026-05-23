const fs = require('fs');
const path = require('path');
const root = path.join(process.cwd(), 'public');
const files = [];
function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p);
    else if (name.endsWith('.html')) files.push(p);
  }
}
walk(root);
const missing = [];
for (const file of files) {
  const html = fs.readFileSync(file, 'utf8');
  for (const match of html.matchAll(/(?:href|src)="(\/[^"#?]+)(?:[#?][^"]*)?"/g)) {
    const url = match[1];
    if (url.startsWith('/api/')) continue;
    const target = path.join(root, url);
    const htmlTarget = path.join(root, url, 'index.html');
    if (!fs.existsSync(target) && !fs.existsSync(htmlTarget)) missing.push(`${path.relative(root, file)} -> ${url}`);
  }
}
if (missing.length) {
  console.error('Broken internal links:\n' + missing.join('\n'));
  process.exit(1);
}
console.log(`Link check OK (${files.length} HTML files)`);
