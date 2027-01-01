import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const css = fs.readFileSync(path.join(root, 'global.css'), 'utf8');
const shell = fs.readFileSync(path.join(root, 'components/Shell.jsx'), 'utf8');
const motion = fs.readFileSync(path.join(root, 'components/MotionLayer.jsx'), 'utf8');
const pkg = JSON.parse(fs.readFileSync(path.join(root, 'package.json'), 'utf8'));
const master = path.resolve(root, '..', 'DESIGN_SYSTEM.md');

assert.ok(fs.existsSync(master), 'Root DESIGN_SYSTEM.md must remain the source of truth');
assert.match(css, /--ca-font-family:\s*"Manrope"/, 'The shared typeface token must be Manrope');
assert.match(css, /--motion-ui:/, 'Shared motion duration token must exist');
assert.match(css, /--ease-out:\s*cubic-bezier\(/, 'Shared motion easing must exist');
assert.match(css, /prefers-reduced-motion:\s*reduce/, 'Reduced-motion support is required');
assert.match(css, /\.ca-motion-root\s*\{\s*display:\s*contents;\s*\}/, 'Motion wrapper must not alter document layout');
assert.doesNotMatch(css, /@keyframes\s+ca-visual-(?:float|glow)/, 'Decorative infinite card keyframes are not allowed');
assert.doesNotMatch(css, /ca-visual-(?:float|glow)/, 'Decorative infinite card motion must be removed');
assert.match(shell, /<MotionLayer>/, 'The shared shell must mount the motion layer');
assert.match(motion, /from ['"]@gsap\/react['"]/, 'GSAP React integration must use useGSAP');
assert.match(motion, /gsap\.matchMedia\(/, 'Animations must be responsive and respect reduced motion');
assert.match(motion, /ScrollTrigger/, 'Scroll reveals must use ScrollTrigger');
assert.match(motion, /autoAlpha/, 'Animated elements must not remain clickable while hidden');
assert.match(motion, /usePathname/, 'Motion must reinitialize on client-side route changes');
assert.match(motion, /revertOnUpdate:\\s*true/, 'GSAP contexts must revert on route updates');
assert.equal(pkg.dependencies.gsap, '^3.15.1', 'GSAP runtime dependency is required');
assert.equal(pkg.dependencies['@gsap/react'], '^2.1.2', 'GSAP React integration dependency is required');
console.log('Design-system source contract passed (GSAP setup, responsive motion, reduced motion and shared layout).');
