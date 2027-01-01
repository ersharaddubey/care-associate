export default function PLaundryEssentialsPickup() {
  return (
    <>
      <ca-comment data-v={"title: Laundry &amp; Essentials Pickup | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Hospital attendants, older adults and recovering patients who need permitted personal items collected or delivered. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Laundry & Essentials Pickup"}
            </h1>
            <p>
              {"Hospital attendants, older adults and recovering patients who need permitted personal items collected or delivered."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=laundry"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=70&w=900"} alt="Hands offering support" width="900" height="675" />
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
              {"Hospital attendants, older adults and recovering patients who need permitted personal items collected or delivered."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Agree pickup window and item list; collect labelled laundry or approved shopping list; coordinate external laundry/vendor; return items with receipts."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Saves travel time and helps keep clothing and basic personal items available."}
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
              {"Agree pickup window and item list"}
            </li>
            <li>
              {"collect labelled laundry or approved shopping list"}
            </li>
            <li>
              {"coordinate external laundry/vendor"}
            </li>
            <li>
              {"return items with receipts."}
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
              {"No hazardous, restricted or unlabelled items. Third-party laundry and purchase charges are confirmed separately."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you purchase anything requested? Only permitted everyday essentials agreed in advance."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=laundry"}>
              {"Request Laundry & Essentials Pickup"}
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
                {"Item list"}
              </li>
              <li>
                {"Pickup and return address"}
              </li>
              <li>
                {"Any separate-wash instruction"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Can soiled hospital linen be included?"}
            </h3>
            <p>
              {"No. Hospital linen and contaminated items are not collected."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
