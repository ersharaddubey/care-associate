export default function PDoctorAppointmentAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Doctor Appointment Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients arranging a planned consultation or follow-up. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Doctor Appointment Assistance"}
          </h1>
          <p>
            {"Administrative help to find appointment information, coordinate a booking request and understand the hospital's check-in steps."}
          </p>
          <p className="detail-kicker">
            {"For patients arranging a planned consultation or follow-up"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=appointment"}>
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
              {"First-time hospital visitors, patients coordinating follow-up visits, senior citizens and relatives booking appointments for a family member."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"Administrative help to find appointment information, coordinate a booking request and understand the hospital's check-in steps."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Fewer calls and less uncertainty about where to go, what to carry and how to check in."}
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
              {"Help locate the hospital's official appointment channel and relevant department."}
            </li>
            <li>
              {"Coordinate preferred date/time requests and share available options provided by the hospital."}
            </li>
            <li>
              {"Remind the family about documents and previous reports the hospital asks them to bring."}
            </li>
            <li>
              {"Help with check-in, token and locating the consultation area on the visit day."}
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
            {"Provide doctor/department and preferred timing; we coordinate through official channels; you receive confirmed appointment details and visit guidance."}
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
              {"The hospital and doctor determine appointment availability, consultation fees and clinical urgency. Care Associate does not recommend a doctor or diagnose symptoms."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can you guarantee a specific doctor or slot? No. Only the hospital can confirm the appointment."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=appointment"}>
              {"Request Doctor Appointment Assistance"}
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
