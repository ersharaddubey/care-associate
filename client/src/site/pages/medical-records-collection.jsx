export default function PMedicalRecordsCollection() {
  return (
    <>
      <ca-comment data-v={"title: Medical Records &amp; Patient File Collection | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients who need authorised copies of reports, discharge summaries or prescriptions. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Medical Records & Patient File Collection"}
          </h1>
          <p>
            {"For patients who need authorised copies of reports, discharge summaries or prescriptions."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=records"}>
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
              {"Makes records easier to assemble for future consultations. No unauthorised access, editing or disclosure is allowed."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For patients who need authorised copies of reports, discharge summaries or prescriptions."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Identify the medical-records department; prepare the document list and authorisation; track request acknowledgement; hand over approved copies to the patient or authorised representative."}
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
              {"Identify the medical-records department"}
            </li>
            <li>
              {"prepare the document list and authorisation"}
            </li>
            <li>
              {"track request acknowledgement"}
            </li>
            <li>
              {"hand over approved copies to the patient or authorised representative."}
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
              {" No unauthorised access, editing or disclosure is allowed"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Can you collect another person's records? Only with valid consent or lawful authority accepted by the hospital."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=records"}>
              {"Request Medical Records & Patient File Collection"}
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
