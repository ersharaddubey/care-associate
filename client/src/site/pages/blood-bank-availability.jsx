export default function PBloodBankAvailability() {
  return (
    <>
      <ca-comment data-v={"title: Blood Bank Availability Coordination | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Families directed by a hospital to contact authorised blood banks for a specified component. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Blood Bank Availability Coordination"}
            </h1>
            <p>
              {"Families directed by a hospital to contact authorised blood banks for a specified component."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=donor"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1523540451401-62a9b7d94b02?auto=format&fit=crop&q=80&w=900"} alt="A supportive moment for patients and families" width="900" height="675" />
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
              {"Families directed by a hospital to contact authorised blood banks for a specified component."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What we arrange"}
              </h3>
              <p>
                {"Collect component details supplied by hospital; contact authorised centres; relay current availability and official requirements; coordinate follow-up calls."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Provides an organised way to contact relevant authorised centres."}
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
              {"Collect component details supplied by hospital"}
            </li>
            <li>
              {"contact authorised centres"}
            </li>
            <li>
              {"relay current availability and official requirements"}
            </li>
            <li>
              {"coordinate follow-up calls."}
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
              {"No blood sale, donor screening or availability guarantee; compatibility and issue decisions belong to authorised blood banks and clinicians."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you guarantee availability? No."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=donor"}>
              {"Request Blood Bank Availability Coordination"}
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
                {"Blood group and component needed"}
              </li>
              <li>
                {"Hospital requisition form"}
              </li>
              <li>
                {"Treating hospital contact"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Do you supply or sell blood?"}
            </h3>
            <p>
              {"No. We only help you contact authorised blood banks."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
