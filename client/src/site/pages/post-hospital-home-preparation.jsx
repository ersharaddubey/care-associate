export default function PPostHospitalHomePreparation() {
  return (
    <>
      <ca-comment data-v={"title: Post-Hospital Home Preparation | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Families preparing a patient's room and everyday essentials before a planned return home. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Post-Hospital Home Preparation"}
            </h1>
            <p>
              {"Families preparing a patient's room and everyday essentials before a planned return home."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=home-setup"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1608979827489-2b855e79debe?auto=format&fit=crop&q=70&w=900"} alt="Tidy, prepared room" width="900" height="675" />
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
              {"Families preparing a patient's room and everyday essentials before a planned return home."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Prepare clean bedding and clear walkways; arrange approved groceries and personal items; coordinate housekeeping/laundry; confirm agreed items are ready before arrival."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Family members can focus on welcoming the patient instead of rushing to arrange basics."}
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
              {"Prepare clean bedding and clear walkways"}
            </li>
            <li>
              {"arrange approved groceries and personal items"}
            </li>
            <li>
              {"coordinate housekeeping/laundry"}
            </li>
            <li>
              {"confirm agreed items are ready before arrival."}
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
              {"No clinical home-safety assessment, medical equipment installation or transfer advice. Ask the treating team or occupational therapist about adaptations."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you decide what equipment the patient needs? No. Ask the treating clinician."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=home-setup"}>
              {"Request Post-Hospital Home Preparation"}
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
                {"Discharge date"}
              </li>
              <li>
                {"List of essentials needed"}
              </li>
              <li>
                {"Who will give access to the home"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Do you install medical equipment?"}
            </h3>
            <p>
              {"Equipment is set up by the supplier. We coordinate the timing."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
