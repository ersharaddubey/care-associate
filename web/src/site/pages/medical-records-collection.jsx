export default function PMedicalRecordsCollection() {
  return (
    <>
      <ca-comment data-v={"title: Medical Records & Patient File Collection | Care Associate"} />
      <ca-comment data-v={"description: For patients who need authorised copies of reports, discharge summaries or prescriptions. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Medical Records &amp; Patient File Collection</h1>
            <p>
              For patients who need authorised copies of reports, discharge summaries or prescriptions from the medical-records desk.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=records">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm document list, authorisation rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=900"
            alt="Organised medical records and patient file documents ready for authorised collection"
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
              Patients or authorised family members who need copies of reports, discharge summaries or prescriptions from the hospital records department.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Help identifying the records desk, preparing the document list and collecting approved copies for the authorised recipient.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Saves time navigating hospital records processes and keeps approved copies organised for follow-up care or claims.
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
              Collection follows the hospital&apos;s identity and authorisation policy for patient files.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Identify the medical-records department</li>
            <li>Prepare the document list and authorisation</li>
            <li>Track request acknowledgement</li>
            <li>Hand over approved copies to the patient or authorised representative</li>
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
              <p>Share hospital, document types and authorised recipient details.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check records-desk rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>Approved copies are collected and handed over to the authorised contact.</p>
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
              Associates do not alter records, interpret clinical content or collect documents without valid hospital authorisation.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can anyone collect my file? No. The hospital decides who may receive copies based on its identity and consent rules.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=records">
              Request Medical Records Collection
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
