export default function PPatientCompanion() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Patient Companion | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients who need a non-clinical person to accompany them inside the hospital. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Patient Companion"}
          </h1>
          <p>
            {"A companion to help a patient navigate the hospital journey between reception, consultation, tests and billing counters."}
          </p>
          <p className="detail-kicker">
            {"For patients who need a non-clinical person to accompany them inside the hospital"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=accompany"}>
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
              {"Older adults, people attending alone, patients with mobility limitations who can travel safely with non-clinical assistance, and outstation families."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"A companion to help a patient navigate the hospital journey between reception, consultation, tests and billing counters."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"A patient is less likely to feel lost or alone while moving through a large hospital, and family members can receive clearer progress updates."}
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
              {"Accompany the patient between agreed departments and service counters."}
            </li>
            <li>
              {"Help locate the correct floor, lift, reception or waiting area."}
            </li>
            <li>
              {"Keep documents and receipts organised at the patient's direction."}
            </li>
            <li>
              {"Help the patient contact their family and relay administrative updates."}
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
            {"Share the appointment plan and mobility needs; confirm location and shift; the companion meets the patient and follows the agreed route."}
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
              {"The companion does not provide physical lifting, clinical observation, medical interpretation or consent on behalf of the patient. A nurse or medical attendant is needed for clinical needs."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can the companion enter the consultation room? Only if the patient requests it and the hospital/doctor permits."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=accompany"}>
              {"Request Hospital Patient Companion"}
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
