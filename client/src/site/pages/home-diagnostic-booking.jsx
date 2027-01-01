export default function PHomeDiagnosticBooking() {
  return (
    <>
      <ca-comment data-v={"title: Home Diagnostic Booking | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients with an existing test requisition who are eligible for home sample collection. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Home Diagnostic Booking"}
            </h1>
            <p>
              {"Patients with an existing test requisition who are eligible for home sample collection."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=home-diagnostics"}>
                {"Request this service"}
              </a>
              <a className="btn btn-primary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm location coverage, provider credentials where applicable, availability and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1773227055624-07b515ba87c5?auto=format&fit=crop&q=80&w=900"} alt="A caregiver helping an older adult with a mobility aid" width="900" height="675" />
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Who needs this?"}
            </span>
            <h2>
              {"Is this service right for your situation?"}
            </h2>
            <p>
              {"Patients with an existing test requisition who are eligible for home sample collection."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Check the test requisition; confirm authorised lab coverage at the PIN code; share lab-issued preparation instructions; schedule qualified sample collection; track report delivery."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Can reduce travel and waiting for eligible patients while keeping testing with an authorised lab."}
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
              {"Included support"}
            </span>
            <h2>
              {"What we arrange"}
            </h2>
            <p>
              {"Exact tasks are agreed before confirmation and depend on local availability and the patient's needs."}
            </p>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Check the test requisition"}
            </li>
            <li>
              {"confirm authorised lab coverage at the PIN code"}
            </li>
            <li>
              {"share lab-issued preparation instructions"}
            </li>
            <li>
              {"schedule qualified sample collection"}
            </li>
            <li>
              {"track report delivery."}
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"How to request"}
            </span>
            <h2>
              {"From enquiry to confirmed support"}
            </h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">
                {"01"}
              </span>
              <h3>
                {"Tell us the requirement"}
              </h3>
              <p>
                {"Share the patient need, location, preferred date and any relevant instructions or authorisation."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"02"}
              </span>
              <h3>
                {"Review availability"}
              </h3>
              <p>
                {"We check coverage, provider/hospital rules, service scope and applicable charges. You approve before proceeding."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"03"}
              </span>
              <h3>
                {"Confirm and coordinate"}
              </h3>
              <p>
                {"We arrange the agreed service and share the confirmed details or handover update with the authorised contact."}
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
              {"Safety & boundaries"}
            </span>
            <h2>
              {"What this service does not do"}
            </h2>
            <p>
              {"Qualified laboratory personnel collect samples and conduct tests. No test selection, sample collection, diagnosis or result interpretation by Care Associate."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you advise which blood tests are needed? No. The treating clinician decides."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=home-diagnostics"}>
              {"Request Home Diagnostic Booking"}
            </a>
            <a className="btn btn-primary" href="/services/">
              {"Compare services"}
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap detail-grid">
          <article className="detail-panel">
            <h3>
              {"Keep these ready"}
            </h3>
            <ul>
              <li>
                {"Prescription or test requisition"}
              </li>
              <li>
                {"Fasting instructions from the lab"}
              </li>
              <li>
                {"Address and preferred slot"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Who collects the sample?"}
            </h3>
            <p>
              {"Qualified staff of the authorised laboratory."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
