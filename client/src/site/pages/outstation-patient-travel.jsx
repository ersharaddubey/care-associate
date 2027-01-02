export default function POutstationPatientTravel() {
  return (
    <>
      <ca-comment data-v={"title: Outstation Patient Travel Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients and relatives travelling to another city for planned consultation, procedure or follow-up. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Outstation Patient Travel Assistance"}
            </h1>
            <p>
              {"Patients and relatives travelling to another city for planned consultation, procedure or follow-up."}
            </p>
            <div className="actions">
              <a className="button" href={"/dashboard/?next=book&service=travel"}>
                {"Request this service"}
              </a>
              <a className="button" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm provider availability, location coverage and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=920" alt="Hospital corridor" width="900" height="675" />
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
              {"Patients and relatives travelling to another city for planned consultation, procedure or follow-up."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What we arrange"}
              </h3>
              <p>
                {"Coordinate station/airport pickup; arrange local rides; compare accommodation logistics; share itinerary and contact list."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Reduces separate calls and helps families understand travel arrangements before arrival."}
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
              {"Coordinate station/airport pickup"}
            </li>
            <li>
              {"arrange local rides"}
            </li>
            <li>
              {"compare accommodation logistics"}
            </li>
            <li>
              {"share itinerary and contact list."}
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
              {"Not ambulance, medical escort, visa/legal advice or guarantee of vendor availability; fitness to travel must be confirmed by clinician."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you arrange medically supervised travel? Only through a suitable qualified provider, confirmed separately."}
            </p>
          </article>
          <div className="actions">
            <a className="button" href={"/dashboard/?next=book&service=travel"}>
              {"Request Outstation Patient Travel Assistance"}
            </a>
            <a className="button" href="/services/">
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
                {"Train or flight timing"}
              </li>
              <li>
                {"Appointment details"}
              </li>
              <li>
                {"Stay budget and mobility needs"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Do you book medical transport?"}
            </h3>
            <p>
              {"This is for planned, non-emergency travel only."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
