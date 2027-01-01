export default function PMedicinePickup() {
  return (
    <>
      <ca-comment data-v={"title: Prescription Medicine Pickup | Care Associate"} />
      <ca-comment data-v={"description: For patients who have a valid prescription and need help collecting medicines. Learn who this service is for, what's included and how to request it."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Home &amp; recovery support</span>
            <h1>Prescription Medicine Pickup</h1>
            <p>
              For patients who have a valid prescription and need help collecting medicines from a licensed pharmacy.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=medicine">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm prescription details, pharmacy rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=900"
            alt="Sealed prescription medicines collected from a licensed pharmacy against a valid prescription"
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
              Patients or families who hold a valid prescription and need someone to collect the medicines and hand them over with the pharmacy bill.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Collection only against a valid prescription, with the sealed pack and bill returned to the authorised recipient.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Saves a trip when mobility is limited or when the family is managing other hospital tasks.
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
              The pharmacy remains responsible for dispensing decisions and any checks required by law.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Receive the prescription and patient-authorised pickup instructions</li>
            <li>Coordinate with a licensed pharmacy to confirm availability and bill amount</li>
            <li>Collect medicines only against a valid prescription and required checks</li>
            <li>Hand over the pharmacy bill and sealed medicine pack to the patient or authorised recipient</li>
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
              <p>Share the prescription, preferred pharmacy and authorised recipient details.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check pharmacy rules, availability and service charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>Medicines and bill are handed over to the authorised contact as confirmed.</p>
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
              No prescribing, dosage advice, substitutions or purchase of restricted medicines outside applicable rules. The pharmacy makes the final dispensing decision.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you buy a substitute if a medicine is unavailable? No. Ask the prescriber or pharmacist; no substitution is made by the associate.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=medicine">
              Request Prescription Medicine Pickup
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
