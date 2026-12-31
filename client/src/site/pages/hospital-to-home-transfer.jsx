export default function PHospitalToHomeTransfer() {
  return (
    <>
      <ca-comment data-v={"title: Hospital-to-Home Transfer Assistance | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients whose treating team has authorised discharge and whose family needs a planned ride home. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Hospital-to-Home Transfer Assistance"}
            </h1>
            <p>
              {"Patients whose treating team has authorised discharge and whose family needs a planned ride home."}
            </p>
            <div className="actions">
              <a className="btn" href={"/dashboard/?next=book&service=home-shift"}>
                {"Request this service"}
              </a>
              <a className="btn secondary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm location coverage, provider credentials where applicable, availability and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=70&w=900"} alt="Person helping someone in a wheelchair" width="900" height="675" />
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
              {"Patients whose treating team has authorised discharge and whose family needs a planned ride home."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Coordinate pickup time after discharge confirmation; arrange suitable vehicle through a provider; organise luggage; share arrival details with the family."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Fewer last-minute calls and a clearer handover from hospital gate to home."}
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
              {"What we arrange"}
            </h2>
            <p>
              {"Exact tasks are agreed before confirmation and depend on local availability and the patient's needs."}
            </p>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Coordinate pickup time after discharge confirmation"}
            </li>
            <li>
              {"arrange suitable vehicle through a provider"}
            </li>
            <li>
              {"organise luggage"}
            </li>
            <li>
              {"share arrival details with the family."}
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
              {"From enquiry to confirmed support"}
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
                {"Share the patient need, location, preferred date and any relevant instructions or authorisation."}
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
                {"We check coverage, provider/hospital rules, service scope and applicable charges. You approve before proceeding."}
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
                {"We arrange the agreed service and share the confirmed details or handover update with the authorised contact."}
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
              {"Not an ambulance or medical transport. If the patient needs stretcher, oxygen, monitoring or clinical support, use an appropriate medical transport provider."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can this service take an emergency patient? No. Call 112 or arrange medical transport."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=home-shift"}>
              {"Request Hospital-to-Home Transfer Assistance"}
            </a>
            <a className="btn secondary" href="/services/">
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
                {"Expected discharge time"}
              </li>
              <li>
                {"Home address, floor and lift access"}
              </li>
              <li>
                {"Wheelchair or walker needs"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Is this an ambulance?"}
            </h3>
            <p>
              {"No. It is a planned ride with a non-medical escort. Ask for an ambulance if the patient needs one."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
