export default function PDischargeFollowUp() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Discharge &amp; Follow-up Coordination | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For families preparing to take a patient home after the hospital authorises discharge. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Discharge & Follow-up Coordination"}
          </h1>
          <p>
            {"For families preparing to take a patient home after the hospital authorises discharge."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=discharge"}>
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
              {"A checklist helps families avoid leaving behind important documents or receipts. The treating doctor alone authorises discharge."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For families preparing to take a patient home after the hospital authorises discharge."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Track paperwork status; organise discharge summary, reports, prescriptions and final bill; coordinate pharmacy and planned transport; record follow-up details supplied by the hospital."}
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
              {"Track paperwork status"}
            </li>
            <li>
              {"organise discharge summary, reports, prescriptions and final bill"}
            </li>
            <li>
              {"coordinate pharmacy and planned transport"}
            </li>
            <li>
              {"record follow-up details supplied by the hospital."}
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
              {" The treating doctor alone authorises discharge"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Can you speed up a doctor's discharge order? No. Clinical decisions remain with the treating team."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=discharge"}>
              {"Request Hospital Discharge & Follow-up Coordination"}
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
