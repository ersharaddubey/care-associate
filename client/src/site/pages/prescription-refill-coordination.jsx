export default function PPrescriptionRefillCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Prescription Refill Coordination | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Patients with a current valid prescription who need a repeat order coordinated. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Prescription Refill Coordination"}
            </h1>
            <p>
              {"Patients with a current valid prescription who need a repeat order coordinated."}
            </p>
            <div className="actions">
              <a className="button" href={"/dashboard/?next=book&service=refill"}>
                {"Request this service"}
              </a>
              <a className="button" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm provider availability, location coverage and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=901" alt="Medicines at a pharmacy" width="900" height="675" />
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
              {"Patients with a current valid prescription who need a repeat order coordinated."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What we arrange"}
              </h3>
              <p>
                {"Receive prescription and patient authorisation; check stock and price with licensed pharmacy; relay unavailable items; coordinate sealed-order handover."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Helps confirm stock and charges before a pharmacy trip."}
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
              {"Receive prescription and patient authorisation"}
            </li>
            <li>
              {"check stock and price with licensed pharmacy"}
            </li>
            <li>
              {"relay unavailable items"}
            </li>
            <li>
              {"coordinate sealed-order handover."}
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
              {"No prescribing, renewal approval, dosage advice or substitutions; pharmacy decides dispensing."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can you replace an unavailable brand? No. Ask prescriber or pharmacist."}
            </p>
          </article>
          <div className="actions">
            <a className="button" href={"/dashboard/?next=book&service=refill"}>
              {"Request Prescription Refill Coordination"}
            </a>
            <a className="button" href="/services/">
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
                {"Valid prescription"}
              </li>
              <li>
                {"Current medicine list"}
              </li>
              <li>
                {"Delivery address"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Can a brand be substituted?"}
            </h3>
            <p>
              {"We do not substitute. Speak to your doctor or the pharmacist."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
