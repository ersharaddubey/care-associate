import '../global.css';
import '../glass.css';
import '../src/admin-sidebar-match.css';
import '../src/dashboard.css';
import '../src/design-system.css';
import Header from '../src/site/partials/header.jsx';
import Footer from '../src/site/partials/footer.jsx';
import Icons from '../src/site/partials/icons.jsx';
import Emergency from './Emergency';
import SiteBehaviour from './SiteBehaviour';

export default function Shell({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {['tailwind', 'polish', 'footer-design', 'site-design'].map((n) => <link key={n} rel="stylesheet" href={`/${n}.css`} />)}
      </head>
      <body suppressHydrationWarning>
        <Icons />
        <Header />
        {children}
        <Footer />
        <Emergency />
        <div className="mobile-quickbar" aria-label="Quick actions">
          <a href="tel:+918922096699">Call</a>
          <a href="https://wa.me/918922096699" rel="noopener noreferrer">WhatsApp</a>
          <a className="qb-ambulance" href="#emergency" data-open-emergency>Ambulance</a>
          <a className="qb-book" href="/dashboard/?next=book">Book</a>
        </div>
        <SiteBehaviour />
      </body>
    </html>
  );
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0F4C8A' };
