export default function PAttendantFamilyCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Attendant & Family Coordination | Care Associate"} />
      <ca-comment data-v={"description: For families coordinating visitors, routine updates and non-clinical bedside logistics. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Attendant &amp; Family Coordination</h1>
            <p>
              For families coordinating visitors, routine updates and non-clinical bedside logistics during a hospital stay.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=attendant">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital visitor rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=80&w=900"
            alt="Family members coordinating visitor updates and non-clinical bedside logistics at a hospital"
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
              Families who need a single point of contact for visitor-pass information, routine administrative updates and permitted personal-item errands.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Non-clinical coordination so relatives stay aligned on visits, passes and simple bedside logistics.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces repeated calls between relatives and helps keep visitor rules and updates clear.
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
              All coordination follows the hospital&apos;s visitor and attendant policy.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Record the nominated family contact</li>
            <li>Coordinate visitor-pass information under hospital policy</li>
            <li>Share agreed administrative updates</li>
            <li>Help arrange permitted personal-item errands</li>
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
              <p>Share hospital, ward details and the family contact who should receive updates.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check visitor rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed tasks and keep the authorised contact informed.</p>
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
              This is not nursing care. Associates do not give clinical updates, interpret vitals or speak for the medical team.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can the associate share medical condition updates? No. Clinical information comes only from the treating team with proper consent.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=attendant">
              Request Attendant &amp; Family Coordination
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
