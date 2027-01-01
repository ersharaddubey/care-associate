export default function PDiagnosticCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Lab & Diagnostic Coordination | Care Associate"} />
      <ca-comment data-v={"description: For patients who have a test or scan already advised by their clinician. Learn who this service is for, what's included, benefits and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Lab &amp; Diagnostic Coordination</h1>
            <p>
              Non-clinical navigation and administrative coordination for hospital laboratory, imaging and diagnostic counters.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=diagnostics">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm the service scope, location coverage, provider availability and applicable charges before a booking is accepted.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=900"
            alt="Medical laboratory and diagnostic area where patients complete tests ordered by their clinician"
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
              Patients with multiple tests, elderly visitors, outstation families and anyone unfamiliar with a hospital&apos;s diagnostic workflow.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Non-clinical navigation and administrative coordination for hospital laboratory, imaging and diagnostic counters.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Helps reduce time spent locating counters and keeps test orders, tokens and reports organised for the family.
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
              Support is limited to navigation and paperwork help for tests that a clinician has already advised.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Locate the correct laboratory, imaging or diagnostic counter from the hospital map or directions.</li>
            <li>Help organise existing test orders, identity papers and payment receipts the family already holds.</li>
            <li>Assist with token or queue steps the facility allows a companion to complete.</li>
            <li>Collect and hand over reports or digital copies when the counter releases them to the authorised person.</li>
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
              <p>
                Share the existing test order, hospital location, preferred date and any relevant authorisation.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>
                We check coverage, provider/hospital rules, availability and charges. You decide whether to proceed.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>
                We coordinate the confirmed task and share the agreed handover or status update with the authorised contact.
              </p>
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
              Tests must be ordered by an authorised clinician where required. Associates do not select tests, collect clinical samples, operate equipment or interpret results.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you recommend which test to take? No. The treating clinician decides which tests are appropriate.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=diagnostics">
              Request Hospital Lab &amp; Diagnostic Coordination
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
