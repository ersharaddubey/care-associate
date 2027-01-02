export default function PBillingAssistance() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Billing & Payment Desk Assistance | Care Associate"} />
      <ca-comment data-v={"description: For families handling hospital estimates, itemised bills, deposits and discharge payments. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Billing &amp; Payment Desk Assistance</h1>
            <p>
              For families handling hospital estimates, itemised bills, deposits and discharge payments.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=billing">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital rules, authorisation, availability and charges before accepting a booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=900"
            alt="Family reviewing hospital bills and payment documents at a billing desk"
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
              Families managing estimates, deposits, interim bills or final settlement at the hospital billing counter.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>How this service helps</h3>
              <p>
                Helps families keep track of bills, receipts and pending clearances. Associates do not interpret medical charges or handle banking passwords/OTPs.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces confusion at busy payment counters and keeps paper and digital receipts organised for later claims or records.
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
              Support is limited to administrative help the hospital allows a companion to provide.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Locate the correct billing or cash counter from hospital directions.</li>
            <li>Help organise estimates, interim bills, deposits and discharge statements the family already holds.</li>
            <li>Assist with queue or token steps a companion is permitted to complete.</li>
            <li>Keep receipts and clearance papers together for the authorised family contact.</li>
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
                Share the hospital, billing stage (estimate, deposit or discharge) and preferred timing.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>
                We check hospital rules, authorisation, availability and charges. You decide whether to proceed.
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
              Associates do not negotiate hospital tariffs, interpret clinical line items, or handle banking passwords, OTPs or card PINs.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can the associate pay on my behalf with my card or UPI? No. Payments remain under the control of the patient or authorised family member.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=billing">
              Request Billing &amp; Payment Desk Assistance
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
