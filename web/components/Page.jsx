import Emergency from './Emergency';
import SiteBehaviour from './SiteBehaviour';

export default function Page({ page }) {
  return (
    <>
      {page.jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page.jsonLd }} />}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
      <Emergency />
      <SiteBehaviour />
    </>
  );
}
