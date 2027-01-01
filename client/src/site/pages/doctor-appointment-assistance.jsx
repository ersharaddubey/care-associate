export default function PDoctorAppointmentAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Doctor Appointment Assistance | Care Associate"} />
      <ca-comment data-v={"description: For patients who need practical help navigating OPD registration, tokens and clinic counters for an existing appointment. Learn what's included and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Doctor Appointment Assistance</h1>
            <p>
              Practical help navigating OPD registration, tokens and clinic counters for an appointment the patient or family already holds.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=doctor-appt">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital rules, appointment details, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&q=80&w=900"
            alt="Patient and companion at a hospital outpatient clinic waiting area for a scheduled appointment"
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
              Patients with an existing appointment who need help with registration, tokens, finding the right clinic, or collecting papers afterwards.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Non-clinical navigation and administrative support around an appointment the clinician or hospital has already scheduled.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Makes large hospital campuses easier to navigate and reduces missed counters or lost documents.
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
              Exact steps depend on the hospital&apos;s OPD process and what a companion is allowed to do.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Help locate registration, token and clinic counters from hospital directions.</li>
            <li>Assist with permitted queue or form steps for an existing appointment.</li>
            <li>Keep appointment slips, reports and prescriptions organised for the family.</li>
            <li>Relay desk instructions and next steps to the authorised contact.</li>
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
                Share the hospital, department, appointment time and any existing booking reference.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>
                We check hospital rules, availability and charges. You decide whether to proceed.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>
                We coordinate the confirmed task and share status with the authorised contact.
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
              Associates do not book new clinical appointments on clinical judgement, choose specialists, or provide medical advice.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you get me an earlier slot with the doctor? No. Appointment priority and scheduling remain with the hospital and clinician.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=doctor-appt">
              Request Doctor Appointment Assistance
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
