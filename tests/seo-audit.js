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
const issues = [];
for (const file of files) {
  const rel = path.relative(root, file);
  const html = fs.readFileSync(file, 'utf8');
  if (!/<title>[^<]{8,}.*<\/title>/i.test(html)) issues.push(`${rel}: missing title`);
  if (!/<meta name="description" content="[^"]{20,}"/i.test(html)) issues.push(`${rel}: missing meta description`);
  if (!/<link rel="canonical" href="https:\/\/rinawarptech\.com\//i.test(html) && !rel.startsWith('login/') && !rel.startsWith('signup/') && !rel.startsWith('qzje/')) issues.push(`${rel}: missing canonical`);
}
if (issues.length) {
  console.error('SEO audit issues:\n' + issues.join('\n'));
  process.exit(1);
}
console.log(`SEO audit OK (${files.length} HTML files)`);
