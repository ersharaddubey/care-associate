export default function PInsurancePaperwork() {
  return (
    <>
      <ca-comment data-v={"title: Health Insurance &amp; Ayushman Paperwork Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For cashless-policy holders and families using an applicable government health scheme. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Health Insurance & Ayushman Paperwork Assistance"}
          </h1>
          <p>
            {"For cashless-policy holders and families using an applicable government health scheme."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=insurance"}>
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
              {"Keeps paperwork and follow-up requests organised. It does not guarantee cashless approval, eligibility or reimbursement; only the insurer, TPA or scheme authority decides coverage."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For cashless-policy holders and families using an applicable government health scheme."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Help identify the hospital's insurance/TPA desk; organise the document checklist supplied by the hospital or insurer; submit patient-authorised copies; track acknowledgement and missing-document requests."}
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
              {"Help identify the hospital's insurance/TPA desk"}
            </li>
            <li>
              {"organise the document checklist supplied by the hospital or insurer"}
            </li>
            <li>
              {"submit patient-authorised copies"}
            </li>
            <li>
              {"track acknowledgement and missing-document requests."}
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
              {" It does not guarantee cashless approval, eligibility or reimbursement; only the insurer, TPA or scheme authority decides coverage"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Can Care Associate approve a claim? No. The insurer, TPA and hospital decide."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=insurance"}>
              {"Request Health Insurance & Ayushman Paperwork Assistance"}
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
