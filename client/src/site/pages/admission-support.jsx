export default function PAdmissionSupport() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Admission Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For families preparing for a planned hospital admission. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Admission Assistance"}
          </h1>
          <p>
            {"Administrative coordination to help a patient and family move through the hospital's admission desk and settle-in formalities."}
          </p>
          <p className="detail-kicker">
            {"For families preparing for a planned hospital admission"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=admission"}>
              {"Request this service"}
            </a>
            <a className="btn secondary" href="/contact/">
              {"Ask our team"}
            </a>
          </div>
          <p className="hero-assurance">
            {"We confirm the service scope, location coverage, provider availability and applicable charges before a booking is accepted."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Is this right for me?"}
            </span>
            <h2>
              {"Who this service is for"}
            </h2>
            <p>
              {"Families facing a planned procedure, outstation patients, elderly patients and people unfamiliar with the hospital's admission process."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"Administrative coordination to help a patient and family move through the hospital's admission desk and settle-in formalities."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Reduces paperwork confusion and helps families keep track of admission steps while staying with the patient."}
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
              {"Service scope"}
            </span>
            <h2>
              {"What is included"}
            </h2>
            <p>
              {"These are the tasks we can coordinate or assist with when permitted by the hospital, provider and patient's authorisation."}
            </p>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Locate the admission desk and help organise identity, referral and insurance documents."}
            </li>
            <li>
              {"Help the family understand which forms or counters the hospital has asked them to complete."}
            </li>
            <li>
              {"Coordinate with the hospital's admission or patient-relations desk for room/bed status updates."}
            </li>
            <li>
              {"Help keep receipts, estimates and admission papers together for the family."}
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Simple booking process"}
            </span>
            <h2>
              {"How it works"}
            </h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">
                {"01"}
              </span>
              <h3>
                {"Tell us what you need"}
              </h3>
              <p>
                {"Share the patient requirement, hospital/home location, preferred date and any relevant authorisation."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"02"}
              </span>
              <h3>
                {"Confirm scope & charges"}
              </h3>
              <p>
                {"We check coverage, provider/hospital rules, availability and charges. You decide whether to proceed."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"03"}
              </span>
              <h3>
                {"Receive the agreed support"}
              </h3>
              <p>
                {"We coordinate the confirmed task and share the agreed handover or status update with the authorised contact."}
              </p>
            </article>
          </div>
          <p className="detail-process">
            {"Share hospital and admission date; we confirm coverage and documents; the associate supports permitted administrative steps."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Important to know"}
            </span>
            <h2>
              {"What this service does not include"}
            </h2>
            <p>
              {"The hospital decides admission, bed allocation, deposits, clinical priority and treatment. Associates do not negotiate or sign consent on the patient's behalf."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can you guarantee a room or bed? No. Availability and allocation are controlled by the hospital."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=admission"}>
              {"Request Hospital Admission Assistance"}
            </a>
            <a className="btn secondary" href="/services/">
              {"Compare all services"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
