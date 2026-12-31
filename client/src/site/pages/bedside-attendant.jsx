export default function PBedsideAttendant() {
  return (
    <>
      <ca-comment data-v={"title: Bedside Non-Medical Attendant | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Stable patients who need companionship and practical everyday help at the bedside. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Bedside Non-Medical Attendant"}
            </h1>
            <p>
              {"Stable patients who need companionship and practical everyday help at the bedside."}
            </p>
            <div className="actions">
              <a className="btn" href={"/dashboard/?next=book&service=bedside"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=70&w=900"} alt="Attendant talking with an elderly patient" width="900" height="675" />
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
              {"Stable patients who need companionship and practical everyday help at the bedside."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Companionship during an agreed shift; keep water and personal belongings organised; permitted meal assistance when safe; pass non-clinical requests to the nominated family member."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Families get a planned extra pair of hands and can step away briefly."}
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
              {"Companionship during an agreed shift"}
            </li>
            <li>
              {"keep water and personal belongings organised"}
            </li>
            <li>
              {"permitted meal assistance when safe"}
            </li>
            <li>
              {"pass non-clinical requests to the nominated family member."}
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
              {"Not nursing care: no medication administration, wound care, injections, vital-sign interpretation, clinical monitoring or unsafe lifting."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can this replace a nurse? No. A nurse is required for clinical procedures and nursing assessment."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=bedside"}>
              {"Request Bedside Non-Medical Attendant"}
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
                {"Ward and bed number"}
              </li>
              <li>
                {"Visiting and attendant pass rules"}
              </li>
              <li>
                {"Family contact and shift timing"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Can the attendant give medicines or injections?"}
            </h3>
            <p>
              {"No. Medicines and clinical tasks stay with the nursing team."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
