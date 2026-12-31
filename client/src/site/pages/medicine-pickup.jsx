export default function PMedicinePickup() {
  return (
    <>
      <ca-comment data-v={"title: Prescription Medicine Pickup | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients who have a valid prescription and need help collecting medicines. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Prescription Medicine Pickup"}
          </h1>
          <p>
            {"A pickup and handover service for prescribed medicines from an authorised pharmacy, subject to pharmacy rules."}
          </p>
          <p className="detail-kicker">
            {"For patients who have a valid prescription and need help collecting medicines"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=medicine"}>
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
              {"Patients resting at home, elderly people, people with temporary mobility limits and relatives who cannot leave the hospital."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"A pickup and handover service for prescribed medicines from an authorised pharmacy, subject to pharmacy rules."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Saves a separate pharmacy trip and lets the family confirm stock and charges before collection."}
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
              {"Receive the prescription and patient-authorised pickup instructions."}
            </li>
            <li>
              {"Coordinate with a licensed pharmacy to confirm availability and bill amount."}
            </li>
            <li>
              {"Collect medicines only against a valid prescription and required checks."}
            </li>
            <li>
              {"Hand over the pharmacy bill and sealed medicine pack to the patient or authorised recipient."}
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
            {"Send prescription and pickup authorisation; pharmacy confirms stock and amount; associate collects and hands over the sealed order."}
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
              {"No prescribing, dosage advice, substitutions or purchase of restricted medicines outside applicable rules. Pharmacy makes the final dispensing decision."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can you buy a substitute if a medicine is unavailable? No. Ask the prescriber or pharmacist; no substitution is made by the associate."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=medicine"}>
              {"Request Prescription Medicine Pickup"}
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
