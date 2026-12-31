export default function PAttendantFamilyCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Attendant &amp; Family Coordination | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For families coordinating visitors, routine updates and non-clinical bedside logistics. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Attendant & Family Coordination"}
          </h1>
          <p>
            {"For families coordinating visitors, routine updates and non-clinical bedside logistics."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=attendant"}>
              {"Request this service"}
            </a>
            <a className="btn secondary" href="/contact/">
              {"Ask our team"}
            </a>
          </div>
          <p className="hero-assurance">
            {"We confirm hospital rules, authorisation, availability and charges before accepting a booking."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"What this means"}
            </span>
            <h2>
              {"How this service helps"}
            </h2>
            <p>
              {"Reduces repeated calls and clarifies which non-clinical tasks are complete or pending. No clinical status reporting."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For families coordinating visitors, routine updates and non-clinical bedside logistics."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Record the nominated family contact; coordinate visitor-pass information under hospital policy; share agreed administrative updates; help arrange permitted personal-item errands."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Scope of support"}
            </span>
            <h2>
              {"What the associate can help with"}
            </h2>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Record the nominated family contact"}
            </li>
            <li>
              {"coordinate visitor-pass information under hospital policy"}
            </li>
            <li>
              {"share agreed administrative updates"}
            </li>
            <li>
              {"help arrange permitted personal-item errands."}
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Booking process"}
            </span>
            <h2>
              {"Three steps"}
            </h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">
                {"01"}
              </span>
              <h3>
                {"Share the task"}
              </h3>
              <p>
                {"Tell us the hospital, department, patient requirement and preferred time."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"02"}
              </span>
              <h3>
                {"Confirm rules and charges"}
              </h3>
              <p>
                {"We check hospital policy, patient authorisation, coverage and applicable fees before you proceed."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"03"}
              </span>
              <h3>
                {"Get an update"}
              </h3>
              <p>
                {"The associate completes the agreed administrative task and shares the handover/status with the authorised contact."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Important limits"}
            </span>
            <h2>
              {"What is not included"}
            </h2>
            <p>
              {" No clinical status reporting"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Will the associate provide medical updates? No. Clinical updates must come from the treating team."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=attendant"}>
              {"Request Attendant & Family Coordination"}
            </a>
            <a className="btn secondary" href="/services/">
              {"See all services"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
