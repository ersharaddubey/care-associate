export default function PPatientMealTiffin() {
  return (
    <>
      <ca-comment data-v={"title: Patient Meal &amp; Tiffin Subscription | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients recovering at home and families who need recurring meal delivery coordinated. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Patient Meal & Tiffin Subscription"}
            </h1>
            <p>
              {"Patients recovering at home and families who need recurring meal delivery coordinated."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=tiffin"}>
                {"Request this service"}
              </a>
              <a className="btn btn-primary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm location coverage, provider credentials where applicable, availability and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1773234005378-ceebf3c877b9?auto=format&fit=crop&q=70&w=900"} alt="Two hands held with care" width="900" height="675" />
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
              {"Patients recovering at home and families who need recurring meal delivery coordinated."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Agree meal timing and delivery address; relay written dietary restrictions from clinician/dietitian; coordinate daily/weekly orders; confirm provider charges and missed deliveries."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"More predictable meal arrangements and fewer daily calls for the family."}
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
              {"Agree meal timing and delivery address"}
            </li>
            <li>
              {"relay written dietary restrictions from clinician/dietitian"}
            </li>
            <li>
              {"coordinate daily/weekly orders"}
            </li>
            <li>
              {"confirm provider charges and missed deliveries."}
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
              {"Care Associate does not prescribe diets, calculate therapeutic nutrition or guarantee medically tailored food. Food provider is responsible for preparation and handling."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you design a renal/diabetic diet? No. A qualified dietitian or treating clinician must provide it."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=tiffin"}>
              {"Request Patient Meal & Tiffin Subscription"}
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
                {"Diet instructions from the doctor or dietitian"}
              </li>
              <li>
                {"Allergies"}
              </li>
              <li>
                {"Delivery address and meal times"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Do you decide the diet?"}
            </h3>
            <p>
              {"No. Meals follow the instructions of your treating clinician."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
