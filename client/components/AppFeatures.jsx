import { FEATURES } from '../lib/features.js';

export default function AppFeatures({ className = '' }) {
  return <nav className={'bh-features ' + className} aria-label="App features">{FEATURES.map(([href, title, hint]) => <a key={href} href={href}><b>{title}</b><span>{hint}</span></a>)}</nav>;
}
