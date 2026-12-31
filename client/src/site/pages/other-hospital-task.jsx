export default function POtherHospitalTask() {
  return (
    <>
      <ca-comment data-v={"title: Other Hospital Administrative Task | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For a specific non-clinical hospital errand not listed elsewhere. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Other Hospital Administrative Task"}
          </h1>
          <p>
            {"For a specific non-clinical hospital errand not listed elsewhere."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=other"}>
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
              {"Gives families a way to ask about a one-off task without selecting an unrelated service. Restricted, unsafe or clinical tasks are declined."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For a specific non-clinical hospital errand not listed elsewhere."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Describe the exact task and deadline; we check whether it is non-clinical and permitted; agree scope, authorisation and charges; share completion or handover update."}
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
              {"Describe the exact task and deadline"}
            </li>
            <li>
              {"we check whether it is non-clinical and permitted"}
            </li>
            <li>
              {"agree scope, authorisation and charges"}
            </li>
            <li>
              {"share completion or handover update."}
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
              {" Restricted, unsafe or clinical tasks are declined"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Will every custom task be accepted? No. Feasibility and hospital rules are checked first."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=other"}>
              {"Request Other Hospital Administrative Task"}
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
