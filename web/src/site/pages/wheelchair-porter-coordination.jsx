export default function PWheelchairPorterCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Wheelchair & Porter Coordination | Care Associate"} />
      <ca-comment data-v={"description: For visitors who need help locating hospital wheelchair or porter services. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Wheelchair &amp; Porter Coordination</h1>
            <p>
              For visitors who need help locating hospital wheelchair or porter services on campus.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=wheelchair">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital request points, availability and official charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=900"
            alt="Hospital corridor where wheelchair and porter assistance is coordinated for visitors"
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
              Patients and families who need help finding the official wheelchair desk or porter request point inside a large hospital campus.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Help locating the hospital&apos;s own wheelchair or porter service and coordinating the request at the official point.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Saves time navigating unfamiliar campuses when mobility support is needed between counters or buildings.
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
              Wheelchairs and porters are provided by the hospital or its authorised vendor; we help you reach them.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Locate the hospital request point</li>
            <li>Confirm availability and official charges</li>
            <li>Coordinate the request and pickup point</li>
            <li>Help navigate the campus where appropriate</li>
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
              <p>Share hospital, entry point and mobility needs for the visit.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check request-point rules, availability and official charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the request and share status with the authorised contact.</p>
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
              Associates do not provide clinical lifting, medical transfer or emergency evacuation. Hospital equipment and staff remain under hospital control.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Do you supply your own wheelchairs? No. We help you access the hospital&apos;s official wheelchair or porter service.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=wheelchair">
              Request Wheelchair &amp; Porter Coordination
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
