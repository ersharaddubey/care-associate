export default function PDischargeFollowUp() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Discharge & Follow-up Coordination | Care Associate"} />
      <ca-comment data-v={"description: For families preparing to take a patient home after the hospital authorises discharge. Learn what's included and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Discharge &amp; Follow-up Coordination</h1>
            <p>
              For families preparing to take a patient home after the hospital authorises discharge.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=discharge">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital rules, paperwork stage, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=80&w=900"
            alt="Family organising discharge papers and follow-up instructions before taking a patient home"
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
              Families managing discharge summaries, final bills, pharmacy collection and planned follow-up details after the hospital clears the patient to leave.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Administrative help tracking paperwork, organising documents and coordinating pharmacy or transport steps the family already planned.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Keeps discharge documents and next-step instructions together so nothing is left behind at the counter.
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
              Support depends on what the hospital has already authorised and which counters a companion may visit.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Track paperwork status</li>
            <li>Organise discharge summary, reports, prescriptions and final bill</li>
            <li>Coordinate pharmacy and planned transport</li>
            <li>Record follow-up details supplied by the hospital</li>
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
              <p>Share hospital, ward details and the discharge stage the family has reached.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check hospital rules, availability and charges. You decide whether to proceed.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed tasks and share updates with the authorised contact.</p>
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
              Only the hospital decides when a patient is medically fit for discharge. Associates do not influence clinical discharge decisions.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you speed up discharge? No. Clinical clearance and bed processes remain with the hospital team.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=discharge">
              Request Discharge &amp; Follow-up Coordination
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
