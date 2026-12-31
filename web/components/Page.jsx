import Script from 'next/script';

export default function Page({ page }) {
  return (
    <>
      {page.jsonLd && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: page.jsonLd }} />}
      <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: page.html }} />
      <Script id="ca-api" strategy="afterInteractive">{`window.CA_API=${JSON.stringify(process.env.NEXT_PUBLIC_API_URL)}`}</Script>
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
