export default function PReportsCollection() {
  return (
    <>
      <ca-comment data-v={"title: Medical Reports Collection | Care Associate"} />
      <ca-comment data-v={"description: For patients whose reports are ready but need an authorised person to collect them. Learn who this service is for, what's included and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Medical Reports Collection</h1>
            <p>
              For patients whose reports are ready but need an authorised person to collect them from the diagnostic centre or hospital.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=report">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm readiness, identity and authorisation rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900"
            alt="Medical reports and documents ready for authorised collection from a diagnostic centre"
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
              Patients who cannot visit the counter themselves and need an authorised person to collect sealed or printed reports.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Collection against valid patient authorisation and required ID, with handover to the nominated recipient.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Avoids an extra trip when reports are ready and the patient is resting or unable to travel.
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
              Sensitive records are not shared without permission; identity and authorisation rules of the centre apply.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Confirm which report or document is ready and where it can be collected</li>
            <li>Check the centre&apos;s identity and authorisation requirements before dispatch</li>
            <li>Collect sealed or printed reports against valid patient authorisation and required ID</li>
            <li>Deliver the documents to the patient or nominated recipient and confirm handover</li>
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
              <p>Share centre name, report type, readiness status and authorised recipient details.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check collection rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>Reports are collected and handed over to the authorised contact as confirmed.</p>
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
              Associates do not explain, interpret or alter test results. Reports are handed to the patient or authorised recipient only.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you collect reports without patient consent? No. The diagnostic centre&apos;s authorisation and identity rules must be followed.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=report">
              Request Medical Reports Collection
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
