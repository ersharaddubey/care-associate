export default function PBillingAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Billing &amp; Payment Desk Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For families handling hospital estimates, itemised bills, deposits and discharge payments. Learn what's included, the benefits and how to request help."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Billing & Payment Desk Assistance"}
          </h1>
          <p>
            {"For families handling hospital estimates, itemised bills, deposits and discharge payments."}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=billing"}>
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
              {"Helps families keep track of bills, receipts and pending clearances. Associates do not interpret medical charges or handle banking passwords/OTPs."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"Who it is for"}
              </h3>
              <p>
                {"For families handling hospital estimates, itemised bills, deposits and discharge payments."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"What is included"}
              </h3>
              <p>
                {"Locate the billing counter; request estimates or itemised statements from hospital staff; organise receipts and deposit slips; relay billing queries to the authorised billing team."}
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
              {"Locate the billing counter"}
            </li>
            <li>
              {"request estimates or itemised statements from hospital staff"}
            </li>
            <li>
              {"organise receipts and deposit slips"}
            </li>
            <li>
              {"relay billing queries to the authorised billing team."}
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
              {" Associates do not interpret medical charges or handle banking passwords/OTPs"}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked"}
            </h3>
            <p>
              {"Can you decide whether a charge is medically necessary? No. Ask the treating doctor or hospital billing team."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=billing"}>
              {"Request Hospital Billing & Payment Desk Assistance"}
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
