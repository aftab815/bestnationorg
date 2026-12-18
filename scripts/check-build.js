const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const buildDir = path.join(root, 'build');
const forbiddenTokens = ['localhost', '127.0.0.1', 'crm.bestnationorg.com'];

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    return entry.isDirectory() ? walk(full) : [full];
  });
}

const failures = [];
if (!fs.existsSync(buildDir)) {
  console.error('check-build failed: build/ directory not found.');
  process.exit(1);
}

const allBuildFiles = walk(buildDir);
for (const file of allBuildFiles) {
  if (file.toLowerCase().endsWith('.map')) {
    failures.push(`source map present: ${path.relative(root, file)}`);
  }
}

const jsDir = path.join(buildDir, 'static', 'js');
const jsFiles = fs.existsSync(jsDir)
  ? fs
      .readdirSync(jsDir)
      .filter((name) => name.endsWith('.js'))
      .map((name) => path.join(jsDir, name))
  : [];
const htmlFiles = fs
  .readdirSync(buildDir)
  .filter((name) => name.endsWith('.html'))
  .map((name) => path.join(buildDir, name));

for (const file of [...jsFiles, ...htmlFiles]) {
  const text = fs.readFileSync(file, 'utf8').toLowerCase();
  for (const token of forbiddenTokens) {
    if (text.includes(token)) {
      failures.push(`forbidden token "${token}" in ${path.relative(root, file)}`);
    }
  }
}

if (failures.length > 0) {
  console.error('check-build failed:');
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log(
  `check-build passed: scanned ${jsFiles.length} JS and ${htmlFiles.length} HTML file(s); 0 source maps; 0 forbidden tokens.`,
);
