export default function P404() {
  return (
    <>
      <ca-comment data-v={"title: Page not found | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: The page you were looking for could not be found. Go to the home page, book hospital assistance or contact Care Associate."} />
      {" "}
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">
            {"Error 404"}
          </div>
          <h1>
            {"We could not find that page."}
          </h1>
          <p className="muted">
            {"The link may be old or mistyped. You can go back home, start a booking or talk to us."}
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="/">
              {"Go to home page"}
            </a>
            <a className="btn btn-primary" href="/dashboard/?next=book">
              {"Book assistance"}
            </a>
            <a className="btn btn-primary" href="/contact/">
              {"Contact us"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
