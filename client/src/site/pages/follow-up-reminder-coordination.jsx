export default function PFollowUpReminderCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Follow-up Reminder &amp; Coordination | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients coordinating several appointment, test and report dates. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Follow-up Reminder & Coordination"}
            </h1>
            <p>
              {"Patients coordinating several appointment, test and report dates."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=followup"}>
                {"Request this service"}
              </a>
              <a className="btn btn-primary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm provider availability, location coverage and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1773234005378-ceebf3c877b9?auto=format&fit=crop&q=80&w=900"} alt="A supportive family member holding an older adult's hand" width="900" height="675" />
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
              {"Patients coordinating several appointment, test and report dates."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What we arrange"}
              </h3>
              <p>
                {"Record dates supplied by patient; send agreed reminders; coordinate rescheduling through official channels; track completion of admin tasks."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"One clear task list can reduce missed administrative follow-ups."}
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
              {"Features and tasks"}
            </h2>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Record dates supplied by patient"}
            </li>
            <li>
              {"send agreed reminders"}
            </li>
            <li>
              {"coordinate rescheduling through official channels"}
            </li>
            <li>
              {"track completion of admin tasks."}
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
              {"Three steps to confirmed support"}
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
                {"Share the patient need, location, preferred date and relevant instructions."}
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
                {"We check coverage, professional/provider availability, scope and charges. You approve before proceeding."}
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
                {"We arrange the agreed service and share confirmed details or a handover update with the authorised contact."}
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
              {"Reminders are not medical advice; treating clinician's schedule and instructions take priority."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you decide whether a follow-up can be skipped? No."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=followup"}>
              {"Request Follow-up Reminder & Coordination"}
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
                {"Follow-up dates"}
              </li>
              <li>
                {"Discharge advice"}
              </li>
              <li>
                {"Preferred reminder contact"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Will you explain my reports?"}
            </h3>
            <p>
              {"No. Your doctor interprets reports."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
