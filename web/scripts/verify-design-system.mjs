import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const master = path.resolve(root, '..', 'DESIGN_SYSTEM.md');
const css = fs.readFileSync(path.join(root, 'global.css'), 'utf8');
const header = fs.readFileSync(path.join(root, 'src/site/partials/header.jsx'), 'utf8');
const workspace = fs.readFileSync(path.join(root, 'components/Workspace.jsx'), 'utf8');

assert.ok(fs.existsSync(master), 'Root DESIGN_SYSTEM.md must exist');
const rootTokens = css.match(/:root\\s*\\{([\\s\\S]*?)\\n\\}/)?.[1] || '';
assert.ok(rootTokens, 'A root token block must exist');
assert.match(rootTokens, /--ca-font-family:\\s*"Manrope"/, 'The shared typeface token must be Manrope');
for (const token of ['--brand:', '--ink:', '--muted:', '--paper:', '--line:', '--radius-sm:', '--shadow-sm:', '--ca-space-section:', '--motion-ui:', '--ease-out:']) {
  assert.ok(rootTokens.includes(token), 'Missing shared design token: ' + token);
}
assert.doesNotMatch(rootTokens, /--[\\w-]+\\s*:[^;]*!important/i, 'Custom property values must not contain !important');
assert.match(rootTokens, /--ease-out:\\s*cubic-bezier\\(/, 'Motion must use a deliberate easing curve');
assert.match(css, /prefers-reduced-motion:\\s*reduce/, 'Reduced-motion support is required');
assert.match(css, /transition:\\s*[^;]*var\\(--motion-ui\\)/, 'Shared controls must use motion tokens');
assert.match(css, /\\.sitehead--redesigned \\.mobile-nav-panel/, 'Mobile navigation panel styles must exist');
assert.match(header, /<details className="mobile-nav">/, 'Mobile navigation must use native details disclosure');
assert.match(header, /aria-label="Mobile navigation"/, 'Mobile navigation must have a labelled landmark');
assert.match(css, /html body\\[data-public-shell="true"\\] main :is\\(\\.btn, \\.navcta, \\.head-cta\\)/, 'Public controls must share a common style contract');
assert.match(css, /\\.ca-workspace :is\\(button, input, select, textarea\\)/, 'Workspace controls must inherit the shared type system');
assert.match(workspace, /className="ca-workspace"/, 'Workspace must remain inside its scoped style boundary');
assert.doesNotMatch(css, /@keyframes ca-visual-(?:float|glow)/, 'Decorative infinite healthcare-card animations are not allowed');
console.log('Design-system source contract passed (root tokens, shared controls, workspace scope, mobile navigation and reduced motion).');
