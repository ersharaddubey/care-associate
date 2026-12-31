export default function PQueueAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Queue Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients and relatives facing long OPD, billing or diagnostic queues. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Queue Assistance"}
          </h1>
          <p>
            {"A non-clinical helper stays with the agreed hospital task so the patient or family does not have to manage every counter and waiting line alone."}
          </p>
          <p className="detail-kicker">
            {"For patients and relatives facing long OPD, billing or diagnostic queues"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=queue"}>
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
              {"Patients attending OPD, senior citizens, people with limited mobility, and relatives who cannot remain at the hospital throughout the day."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"A non-clinical helper stays with the agreed hospital task so the patient or family does not have to manage every counter and waiting line alone."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Less time spent navigating unfamiliar counters, fewer missed turns, and a family member who can focus on the patient rather than every queue."}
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
              {"Help locate the correct registration, billing or diagnostic queue based on the patient's instructions."}
            </li>
            <li>
              {"Wait in permitted queues where hospital rules allow; some hospitals require the patient to be physically present."}
            </li>
            <li>
              {"Share queue progress and counter updates with the nominated family contact."}
            </li>
            <li>
              {"Help organise tokens, receipts and the next administrative step."}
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
            {"Share hospital, department and expected visit time; we confirm coverage and permitted tasks; the associate provides agreed queue and status support."}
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
              {"This is not a way to bypass hospital rules or obtain priority. Associates do not interpret symptoms, advise on treatment or make clinical decisions."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can an associate stand in every queue? No. Hospital rules differ; we confirm what is permitted before accepting the task."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=queue"}>
              {"Request Hospital Queue Assistance"}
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
