export default function POpdRegistration() {
  return (
    <>
      <ca-comment data-v={"title: OPD Registration Assistance | Care Associate"} />
      <ca-comment data-v={"description: For new or returning out-patients who need help with registration formalities. Learn who this service is for, what's included and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>OPD Registration Assistance</h1>
            <p>
              For new or returning out-patients who need help with registration formalities at the hospital.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=registration">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital registration rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&q=80&w=900"
            alt="Hospital OPD registration desk where patients complete outpatient formalities"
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
              New or returning out-patients who need help finding the correct registration counter and organising documents.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Administrative help with OPD registration steps the hospital requires, using information the patient verifies.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces confusion at busy registration desks and helps keep tokens and receipts organised.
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
              The patient or authorised representative must verify information and sign consent where required.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Identify the correct OPD registration counter or official digital registration route</li>
            <li>Help organise patient ID and other documents requested by the hospital</li>
            <li>Assist with filling administrative fields using information supplied and checked by the patient</li>
            <li>Help locate the correct department after registration and keep the token/receipt safe</li>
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
              <p>Share hospital, department and whether this is a new or returning OPD visit.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check registration rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed task and share status with the authorised contact.</p>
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
              Associates do not create medical history or provide false information. The patient or authorised representative must verify details and sign consent where required.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you register without the patient present? Only if the hospital&apos;s official policy allows it and the required authorisation is available.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=registration">
              Request OPD Registration Assistance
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
