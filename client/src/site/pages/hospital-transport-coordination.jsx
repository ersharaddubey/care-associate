export default function PHospitalTransportCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Transport Coordination | Care Associate"} />
      <ca-comment data-v={"description: For planned, non-emergency journeys to or from a hospital. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Transport Coordination</h1>
            <p>
              For planned, non-emergency journeys to or from a hospital when the family needs help arranging suitable transport.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=transport">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm coverage, vehicle options, availability and charges before a booking is accepted.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=900"
            alt="Planned non-emergency patient transport vehicle for hospital drop or pickup"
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
              Families arranging a planned trip to hospital, a discharge drop home, or a follow-up visit when mobility or logistics need coordination.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Coordination of pickup and drop details, vehicle options and driver information for non-emergency journeys.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces last-minute transport stress and keeps arrival timing aligned with hospital appointments or discharge windows.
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
              Exact vehicle type and fare depend on local availability and the mobility needs you share.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Collect pickup/drop details and mobility needs</li>
            <li>Check available vehicle options and fare</li>
            <li>Share driver/pickup information</li>
            <li>Coordinate arrival with the family</li>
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
              <p>Share locations, preferred time, mobility notes and any hospital gate instructions.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check vehicle options, coverage and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We share confirmed pickup details and coordinate with the authorised contact.</p>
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
              This is not an ambulance or emergency response service. Clinical transport and emergency cases must use authorised emergency services.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Is this an ambulance? No. We coordinate planned, non-emergency transport only.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=transport">
              Request Hospital Transport Coordination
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
