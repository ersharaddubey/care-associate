export default function PAdmissionSupport() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Admission Assistance | Care Associate"} />
      <ca-comment data-v={"description: For families preparing for a planned hospital admission. Learn who this service is for, what's included, benefits and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Admission Assistance</h1>
            <p>
              Administrative coordination to help a patient and family move through the hospital&apos;s admission desk and settle-in formalities.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=admission">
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
            src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=900"
            alt="Hospital reception desk where families complete admission formalities with administrative support"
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
              Families facing a planned procedure, outstation patients, elderly patients and people unfamiliar with the hospital&apos;s admission process.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Administrative coordination to help a patient and family move through the hospital&apos;s admission desk and settle-in formalities.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces paperwork confusion and helps keep admission documents, estimates and receipts organised for the family.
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
              Exact tasks are agreed before confirmation and depend on hospital rules and the documents the family already holds.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Locate the admission desk and help organise identity, referral and insurance documents.</li>
            <li>Help the family understand which forms or counters the hospital has asked them to complete.</li>
            <li>Coordinate with the hospital&apos;s admission or patient-relations desk for room/bed status updates.</li>
            <li>Help keep receipts, estimates and admission papers together for the family.</li>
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
                Share the patient requirement, hospital location, preferred date and any relevant authorisation.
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
              The hospital decides admission, bed allocation, deposits, clinical priority and treatment. Associates do not negotiate or sign consent on the patient&apos;s behalf.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you guarantee a room or bed? No. Availability and allocation are controlled by the hospital.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=admission">
              Request Hospital Admission Assistance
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
