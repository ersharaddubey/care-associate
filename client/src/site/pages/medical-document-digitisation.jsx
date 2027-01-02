export default function PMedicalDocumentDigitisation() {
  return (
    <>
      <ca-comment data-v={"title: Medical Document Digitisation | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients and caregivers managing reports across multiple hospitals, specialists or cities. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Medical Document Digitisation"}
            </h1>
            <p>
              {"Patients and caregivers managing reports across multiple hospitals, specialists or cities."}
            </p>
            <div className="actions">
              <a className="btn btn-primary" href={"/dashboard/?next=book&service=digitization"}>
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
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=900"} alt="Patient reports organised for a family member" width="900" height="675" />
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
              {"Patients and caregivers managing reports across multiple hospitals, specialists or cities."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Collect authorised papers; scan readable copies; organise by date, hospital or type; share only with patient-approved recipients."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Makes reports easier to find before appointments and reduces searching through paper files."}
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
              {"Collect authorised papers"}
            </li>
            <li>
              {"scan readable copies"}
            </li>
            <li>
              {"organise by date, hospital or type"}
            </li>
            <li>
              {"share only with patient-approved recipients."}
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
              {"No interpretation, editing or unauthorised sharing. Digital copies do not replace originals where required."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Will you send records to a doctor? Only if the patient explicitly authorises the recipient and sharing method."}
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href={"/dashboard/?next=book&service=digitization"}>
              {"Request Medical Document Digitisation"}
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
                {"Reports, prescriptions and discharge summaries"}
              </li>
              <li>
                {"Patient authorisation"}
              </li>
              <li>
                {"Where to share the files"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Is my data private?"}
            </h3>
            <p>
              {"Share only what is needed, and only with an authorised recipient."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
