export default function PHomePhysiotherapyBooking() {
  return (
    <>
      <ca-comment data-v={"title: Home Physiotherapy Booking | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients whose clinician has recommended home physiotherapy, including post-operative or mobility rehabilitation. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Home Physiotherapy Booking"}
            </h1>
            <p>
              {"Patients whose clinician has recommended home physiotherapy, including post-operative or mobility rehabilitation."}
            </p>
            <div className="actions">
              <a className="btn" href={"/dashboard/?next=book&service=physio"}>
                {"Request this service"}
              </a>
              <a className="btn secondary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm provider availability, location coverage and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?auto=format&fit=crop&q=70&w=900"} alt="Care professional with a seated senior" width="900" height="675" />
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
              {"Patients whose clinician has recommended home physiotherapy, including post-operative or mobility rehabilitation."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What we arrange"}
              </h3>
              <p>
                {"Collect referral and goals; check qualified/registered physiotherapist availability; confirm credentials and session fee; coordinate appointment and rescheduling."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Makes a home visit easier to arrange for patients who find travel difficult."}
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
              {"Collect referral and goals"}
            </li>
            <li>
              {"check qualified/registered physiotherapist availability"}
            </li>
            <li>
              {"confirm credentials and session fee"}
            </li>
            <li>
              {"coordinate appointment and rescheduling."}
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
              {"Assessment, exercise prescription and treatment belong to the physiotherapist; do not change exercises without professional guidance."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can Care Associate prescribe exercises? No."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=physio"}>
              {"Request Home Physiotherapy Booking"}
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
                {"Doctor advice or treatment plan"}
              </li>
              <li>
                {"Recent reports"}
              </li>
              <li>
                {"A clear space at home"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Who provides the session?"}
            </h3>
            <p>
              {"A qualified, registered physiotherapist."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
