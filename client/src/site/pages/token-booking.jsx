export default function PTokenBooking() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Token Booking | Care Associate"} />
      <ca-comment data-v={"description: For patients who need help with token or registration-counter logistics. Learn who this service is for, what's included, benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Token Booking</h1>
            <p>
              For patients who need help with token or registration-counter logistics at the hospital.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=token">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm the hospital&apos;s token process, what is permitted, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=900"
            alt="Hospital token and registration counter where patients obtain queue numbers"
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
              Patients who need practical help locating token counters, organising required details and sharing the next step with family.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Coordination around the hospital&apos;s own token process — not a guarantee of appointment time or priority.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces confusion at busy counters and keeps token numbers and next steps clearly shared.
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
              A token does not guarantee a consultation time or doctor availability. The hospital controls issuance and queue order.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Confirm the hospital&apos;s token process and counter location where information is available</li>
            <li>Coordinate the required patient details and documents with the authorised family member</li>
            <li>Collect or help obtain a token only where the hospital permits an associate to do so</li>
            <li>Share token number, counter and next-step information with the patient or family</li>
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
              <p>Share hospital, department and whether remote or on-site token steps are required.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check hospital rules, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the confirmed task and share token details with the authorised contact.</p>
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
              No false identity or proxy use. Eligibility, token issuance and queue order remain under hospital control.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can a token be booked remotely? It depends on the hospital&apos;s own system and rules; availability is confirmed before booking.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=token">
              Request Hospital Token Booking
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
