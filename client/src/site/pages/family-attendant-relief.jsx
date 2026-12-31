export default function PFamilyAttendantRelief() {
  return (
    <>
      <ca-comment data-v={"title: Family Attendant Relief Shift | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: A family caregiver who needs a scheduled short break while a stable patient receives non-clinical company. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Family Attendant Relief Shift"}
            </h1>
            <p>
              {"A family caregiver who needs a scheduled short break while a stable patient receives non-clinical company."}
            </p>
            <div className="actions">
              <a className="btn" href={"/dashboard/?next=book&service=relief"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1773227059334-38d10a9075f2?auto=format&fit=crop&q=70&w=900"} alt="Caregiver holding hands with two elderly women" width="900" height="675" />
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
              {"A family caregiver who needs a scheduled short break while a stable patient receives non-clinical company."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Agree shift hours and handover notes; confirm permitted tasks; provide companionship and everyday assistance; share a shift-end update."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Caregivers can plan time for rest, meals, work or errands with clearer handover."}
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
              {"Agree shift hours and handover notes"}
            </li>
            <li>
              {"confirm permitted tasks"}
            </li>
            <li>
              {"provide companionship and everyday assistance"}
            </li>
            <li>
              {"share a shift-end update."}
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
              {"Not respite nursing or continuous clinical supervision. If the patient needs skilled care or cannot safely be left with non-clinical support, arrange qualified care."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can the associate manage a medical emergency? No. Call emergency services and the patient's clinical team."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=relief"}>
              {"Request Family Attendant Relief Shift"}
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
                {"Shift start and end time"}
              </li>
              <li>
                {"Patient routine and handover notes"}
              </li>
              <li>
                {"Backup family phone number"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Can I step out during the shift?"}
            </h3>
            <p>
              {"Yes, for non-medical support, if you stay reachable and hospital rules allow it."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
