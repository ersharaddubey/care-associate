import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const projectRoot = path.resolve(process.cwd(), '..');
const excluded = new Set(['.git', '.claude', '.next', 'node_modules', 'dist', 'build', 'coverage']);
const markdownFiles = [];
const docsDirectories = [];

function walk(directory) {
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (excluded.has(entry.name)) continue;
      if (entry.name.toLowerCase() === 'docs') docsDirectories.push(path.relative(projectRoot, path.join(directory, entry.name)));
      walk(path.join(directory, entry.name));
    } else if (entry.isFile() && /\.md$/i.test(entry.name)) {
      markdownFiles.push(path.relative(projectRoot, path.join(directory, entry.name)));
    }
  }
}

walk(projectRoot);
assert.deepEqual(markdownFiles, [], 'Repository must not contain Markdown files');
assert.deepEqual(docsDirectories, [], 'Deleted docs directories must not be reintroduced');

const nativeApp = fs.readFileSync(path.join(projectRoot, 'mobile-app/App.js'), 'utf8');
const nativeTheme = fs.readFileSync(path.join(projectRoot, 'mobile-app/theme.js'), 'utf8');
const socialPreview = fs.readFileSync(path.join(projectRoot, 'client/tools/make-og-image.py'), 'utf8');
for (const source of [nativeApp, nativeTheme, socialPreview]) {
  assert.doesNotMatch(source, /#1767A5|#124F80|#0F4C8A|#E6F0FB|#B7CFE2/i, 'Legacy blue palette must not return to native or social-preview assets');
}
assert.match(nativeApp, /backgroundColor:\s*C\.pSoft/, 'Native booking estimate panels must use the shared theme token');
assert.match(socialPreview, /#0F766E/, 'Social preview artwork must use the shared teal brand');
console.log('Repository hygiene and cross-platform brand checks passed.');
