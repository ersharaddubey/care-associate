export default function PPharmacyCollection() {
  return (
    <>
      <ca-comment data-v={"title: Pharmacy Queue &amp; Prescription Collection | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients managing pharmacy counters, bills and prescribed medicine handover. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Pharmacy Queue & Prescription Collection"}
          </h1>
          <p>
            {"A focused hospital-pharmacy assistance service for queue navigation, bill collection and authorised medicine pickup."}
          </p>
          <p className="detail-kicker">
            {"For patients managing pharmacy counters, bills and prescribed medicine handover"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=pharmacy"}>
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
              {"Patients discharged from hospital, elderly visitors, caregivers handling multiple prescriptions and relatives coordinating pharmacy visits."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"A focused hospital-pharmacy assistance service for queue navigation, bill collection and authorised medicine pickup."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Keeps pharmacy tasks organised at a busy time and reduces repeated counter visits."}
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
              {"Locate the correct hospital pharmacy counter and queue."}
            </li>
            <li>
              {"Help organise prescriptions, discharge medication lists and pharmacy slips."}
            </li>
            <li>
              {"Coordinate payment and receipt collection with the patient or authorised payer."}
            </li>
            <li>
              {"Collect and hand over the pharmacy's sealed order and receipt where permitted."}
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
            {"Share prescription and pharmacy location; we check authorisation; associate coordinates queue, payment instructions and handover."}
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
              {"Only the pharmacist can confirm dispensing, availability, substitutions and medicine instructions. Associates do not advise on dosage or administer medicines."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can an associate explain how to take the medicines? No. Follow the prescriber's instructions and ask the dispensing pharmacist."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=pharmacy"}>
              {"Request Pharmacy Queue & Prescription Collection"}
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
