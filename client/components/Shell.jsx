import '../global.css';
import Header from '../src/site/partials/header.jsx';
import Footer from '../src/site/partials/footer.jsx';
import Icons from '../src/site/partials/icons.jsx';
import Emergency from './Emergency';
import SiteBehaviour from './SiteBehaviour';
import MotionLayer from './MotionLayer.jsx';
import ParallaxStars from './ParallaxStars.jsx';
import RevealEffects from './RevealEffects.jsx';

export default function Shell({ children, fontClassName = '' }) {
  return (
    <html lang="en" className={fontClassName} suppressHydrationWarning>
      <body data-public-shell="true" suppressHydrationWarning>
        <ParallaxStars />
        <RevealEffects />
        <MotionLayer>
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
        </MotionLayer>
      </body>
    </html>
  );
}
export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#0B6394' };
