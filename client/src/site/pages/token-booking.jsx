export default function PTokenBooking() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Token Booking | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients who need help with token or registration-counter logistics. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Hospital Token Booking"}
          </h1>
          <p>
            {"Assistance with the administrative token-collection step at a hospital, subject to that hospital's rules and token process."}
          </p>
          <p className="detail-kicker">
            {"For patients who need help with token or registration-counter logistics"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=token"}>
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
              {"Patients unfamiliar with the hospital, relatives arranging a visit for an elderly family member, and people who need help understanding where token collection happens."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"Assistance with the administrative token-collection step at a hospital, subject to that hospital's rules and token process."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Reduces confusion around the first administrative step and helps families arrive better prepared."}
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
              {"Confirm the hospital's token process and counter location where information is available."}
            </li>
            <li>
              {"Coordinate the required patient details and documents with the authorised family member."}
            </li>
            <li>
              {"Collect or help obtain a token only where the hospital permits an associate to do so."}
            </li>
            <li>
              {"Share token number, counter and next-step information with the patient or family."}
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
            {"Tell us the hospital and department; we check the process; the token task is completed only through permitted official channels."}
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
              {"A token does not guarantee a consultation time or doctor availability. The hospital controls token issuance, eligibility and queue order. No false identity or proxy use."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can a token be booked remotely? It depends on the hospital's own system and rules; availability is confirmed before booking."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=token"}>
              {"Request Hospital Token Booking"}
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
