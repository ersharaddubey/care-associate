export default function PReportsCollection() {
  return (
    <>
      <ca-comment data-v={"title: Medical Reports Collection | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: For patients whose reports are ready but need an authorised person to collect them. Learn who this service is for, what's included, benefits and how to request it."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">
            {"Hospital assistance"}
          </span>
          <h1>
            {"Medical Reports Collection"}
          </h1>
          <p>
            {"Non-clinical assistance to collect ready reports, scans or other patient documents from a hospital or diagnostic centre with proper authorisation."}
          </p>
          <p className="detail-kicker">
            {"For patients whose reports are ready but need an authorised person to collect them"}
          </p>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=report"}>
              {"Request this service"}
            </a>
            <a className="btn secondary" href="/contact/">
              {"Ask our team"}
            </a>
          </div>
          <p className="hero-assurance">
            {"We confirm the service scope, location coverage, provider availability and applicable charges before a booking is accepted."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Is this right for me?"}
            </span>
            <h2>
              {"Who this service is for"}
            </h2>
            <p>
              {"Patients recovering at home, elderly people, working relatives and families managing several hospital visits."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What you can expect"}
              </h3>
              <p>
                {"Non-clinical assistance to collect ready reports, scans or other patient documents from a hospital or diagnostic centre with proper authorisation."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Why families use it"}
              </h3>
              <p>
                {"Avoids an extra trip just to collect paperwork and helps keep the patient's next appointment preparation on track."}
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
              {"Service scope"}
            </span>
            <h2>
              {"What is included"}
            </h2>
            <p>
              {"These are the tasks we can coordinate or assist with when permitted by the hospital, provider and patient's authorisation."}
            </p>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Confirm which report or document is ready and where it can be collected."}
            </li>
            <li>
              {"Check the centre's identity and authorisation requirements before dispatch."}
            </li>
            <li>
              {"Collect sealed or printed reports against valid patient authorisation and required ID."}
            </li>
            <li>
              {"Deliver the documents to the patient or nominated recipient and confirm handover."}
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Simple booking process"}
            </span>
            <h2>
              {"How it works"}
            </h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">
                {"01"}
              </span>
              <h3>
                {"Tell us what you need"}
              </h3>
              <p>
                {"Share the patient requirement, hospital/home location, preferred date and any relevant authorisation."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"02"}
              </span>
              <h3>
                {"Confirm scope & charges"}
              </h3>
              <p>
                {"We check coverage, provider/hospital rules, availability and charges. You decide whether to proceed."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"03"}
              </span>
              <h3>
                {"Receive the agreed support"}
              </h3>
              <p>
                {"We coordinate the confirmed task and share the agreed handover or status update with the authorised contact."}
              </p>
            </article>
          </div>
          <p className="detail-process">
            {"Share report details and authorisation; we confirm readiness and collection rules; the associate collects and hands over the documents."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Important to know"}
            </span>
            <h2>
              {"What this service does not include"}
            </h2>
            <p>
              {"Associates do not explain, interpret or alter test results. Reports are handed to the patient or authorised recipient; sensitive records are not shared without permission."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Common question"}
            </h3>
            <p>
              {"Can you collect reports without patient consent? No. The diagnostic centre's authorisation and identity rules must be followed."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=report"}>
              {"Request Medical Reports Collection"}
            </a>
            <a className="btn secondary" href="/services/">
              {"Compare all services"}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
