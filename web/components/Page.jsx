import Emergency from './Emergency';
import SiteBehaviour from './SiteBehaviour';

export default function Page({ page, main }) {
  const blob = (html) => <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />;
  return (
    <>
      {page.jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page.jsonLd }} />}
      {blob(page.parts[0])}
      {page.native && <main id="main">{main}</main>}
      {page.native && blob(page.parts[1])}
      <Emergency />
      <SiteBehaviour />
    </>
  );
}
