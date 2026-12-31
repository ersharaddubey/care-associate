export default function POpdRegistration() {
  return (
    <>
      <ca-comment data-v={"title: OPD Registration Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For new or returning out-patients who need help with registration formalities. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"OPD Registration Assistance"}
          </h1>
          <p>
            {"Support with the administrative steps before an outpatient consultation, including finding the registration desk and preparing required information."}
          </p>
          <p className="detail-kicker">
            {"For new or returning out-patients who need help with registration formalities"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=registration"}>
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
              {"First-time visitors, elderly patients, people unfamiliar with hospital systems and families accompanying a patient."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"Support with the administrative steps before an outpatient consultation, including finding the registration desk and preparing required information."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Makes the first hospital visit less confusing and reduces avoidable trips between counters."}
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
              {"Identify the correct OPD registration counter or official digital registration route."}
            </li>
            <li>
              {"Help organise patient ID and other documents requested by the hospital."}
            </li>
            <li>
              {"Assist with filling administrative fields using information supplied and checked by the patient."}
            </li>
            <li>
              {"Help locate the correct department after registration and keep the token/receipt safe."}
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
            {"Share hospital and visit details; we confirm requirements; the associate helps with permitted registration steps."}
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
              {"The patient or authorised representative must verify information and sign consent where required. Associates do not create medical history or provide false information."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can you register without the patient present? Only if the hospital's official policy allows it and the required authorisation is available."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=registration"}>
              {"Request OPD Registration Assistance"}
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
