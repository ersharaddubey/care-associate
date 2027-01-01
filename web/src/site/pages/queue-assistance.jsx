export default function PQueueAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Queue Assistance | Care Associate"} />
      <ca-comment data-v={"description: For patients and relatives facing long OPD, billing or diagnostic queues. Learn who this service is for, what's included and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Queue Assistance</h1>
            <p>
              For patients and relatives facing long OPD, billing or diagnostic queues who need practical queue support.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=queue">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital queue rules, what is permitted, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=900"
            alt="Hospital waiting area where patients and families manage OPD and diagnostic queues"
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
              Patients and relatives dealing with long registration, billing or diagnostic queues who need status updates and permitted standing support.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Help locating the correct queue, permitted waiting where rules allow, and updates to the nominated family contact.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Makes long wait times more manageable and keeps the family informed without guessing which counter is next.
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
              This is not a way to bypass hospital rules or obtain priority.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Help locate the correct registration, billing or diagnostic queue based on the patient&apos;s instructions</li>
            <li>Wait in permitted queues where hospital rules allow; some hospitals require the patient to be physically present</li>
            <li>Share queue progress and counter updates with the nominated family contact</li>
            <li>Help organise tokens, receipts and the next administrative step</li>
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
              <p>Share hospital, counter type and whether the patient must remain present.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check what the hospital permits, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed task and share progress with the authorised contact.</p>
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
              Associates do not interpret symptoms, advise on treatment or make clinical decisions. Priority and queue rules stay with the hospital.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can an associate stand in every queue? No. Hospital rules differ; we confirm what is permitted before accepting the task.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=queue">
              Request Hospital Queue Assistance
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
