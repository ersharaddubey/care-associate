export default function PPharmacyCollection() {
  return (
    <>
      <ca-comment data-v={"title: Pharmacy Queue & Prescription Collection | Care Associate"} />
      <ca-comment data-v={"description: For patients managing pharmacy counters, bills and prescribed medicine handover. Learn who this service is for and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Pharmacy Queue &amp; Prescription Collection</h1>
            <p>
              For patients managing hospital pharmacy counters, bills and prescribed medicine handover.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=pharmacy">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital pharmacy rules, authorisation, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=900"
            alt="Hospital pharmacy counter where prescriptions are processed and collected"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who needs this?</span>
            <h2>Is this service right for your situation?</h2>
            <p>
              Families who need help locating the hospital pharmacy, managing the queue and collecting a sealed order with the receipt.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Navigation and administrative help at pharmacy counters; the pharmacist remains responsible for dispensing.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Shortens time spent finding the right counter and keeps prescriptions and receipts organised.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Included support</span>
            <h2>What we arrange</h2>
            <p>
              Support is limited to steps a companion is allowed to complete at the hospital pharmacy.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Locate the correct hospital pharmacy counter and queue</li>
            <li>Help organise prescriptions, discharge medication lists and pharmacy slips</li>
            <li>Coordinate payment and receipt collection with the patient or authorised payer</li>
            <li>Collect and hand over the pharmacy&apos;s sealed order and receipt where permitted</li>
          </ul>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Simple booking process</span>
            <h2>How it works</h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">01</span>
              <h3>Tell us what you need</h3>
              <p>Share hospital, pharmacy location and prescription or discharge medication list details.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check pharmacy rules, availability and charges. You decide whether to proceed.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed task and share handover details with the authorised contact.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Important to know</span>
            <h2>What this service does not include</h2>
            <p>
              Only the pharmacist can confirm dispensing, availability, substitutions and medicine instructions. Associates do not advise on dosage or administer medicines.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can an associate explain how to take the medicines? No. Follow the prescriber&apos;s instructions and ask the dispensing pharmacist.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=pharmacy">
              Request Pharmacy Queue &amp; Collection
            </a>
            <a className="btn btn-primary" href="/services/">
              Compare all services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
