export default function PPatientCompanion() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Patient Companion | Care Associate"} />
      <ca-comment data-v={"description: For patients who need a non-clinical person to accompany them inside the hospital. Learn who this service is for, what's included and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Patient Companion</h1>
            <p>
              For patients who need a non-clinical person to accompany them inside the hospital between departments and counters.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=accompany">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital companion rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900"
            alt="Patient accompanied through hospital corridors between departments and service counters"
            width="900"
            height="675"
            fetchPriority="high"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who needs this?</span>
            <h2>Is this service right for your situation?</h2>
            <p>
              Patients who prefer company while moving between agreed departments, finding floors and keeping documents organised.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Non-clinical accompaniment for navigation, document organisation and family updates at the patient&apos;s direction.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Makes large campuses less stressful and keeps a clear line of communication with relatives.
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
              Exact paths depend on hospital rules and what the patient asks the companion to do.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Accompany the patient between agreed departments and service counters</li>
            <li>Help locate the correct floor, lift, reception or waiting area</li>
            <li>Keep documents and receipts organised at the patient&apos;s direction</li>
            <li>Help the patient contact their family and relay administrative updates</li>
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
              <p>Share hospital, visit plan and any mobility or timing notes.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check companion rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed shift and share status with the authorised contact.</p>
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
              The companion does not provide physical lifting, clinical observation, medical interpretation or consent on behalf of the patient. A nurse or medical attendant is needed for clinical tasks.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can the companion enter the consultation room? Only if the patient requests it and the hospital/doctor permits.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=accompany">
              Request Hospital Patient Companion
            </a>
            <a className="btn secondary" href="/services/">
              Compare all services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
