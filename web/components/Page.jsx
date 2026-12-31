export default function Page({ page, main }) {
  return (
    <>
      {page.jsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: page.jsonLd }}
        />
      )}
      <main id="main">{main}</main>
    </>
  );
}
