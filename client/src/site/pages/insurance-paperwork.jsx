export default function PInsurancePaperwork() {
  return (
    <>
      <ca-comment data-v={"title: Insurance Paperwork Coordination | Care Associate"} />
      <ca-comment data-v={"description: For families organising hospital and insurer documents for cashless or reimbursement claims. Learn what's included and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Insurance Paperwork Coordination</h1>
            <p>
              Practical help organising hospital and insurer documents for cashless or reimbursement processes the family already has underway.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=insurance">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm scope, hospital/insurer desk rules, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=900"
            alt="Organised insurance and hospital paperwork for cashless or reimbursement claims"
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
              Families dealing with pre-authorisation forms, discharge summaries, bills and claim checklists supplied by the hospital or insurer.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>How this service helps</h3>
              <p>
                Keeps required papers in order and helps the family follow the checklist the hospital TPA desk or insurer has given them.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces missed documents and repeated trips to counters when multiple forms are required.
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
              Support is administrative only. Policy decisions and claim outcomes stay with the insurer and hospital.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Help collect and organise forms, bills and discharge papers the hospital or TPA has listed.</li>
            <li>Locate the insurance / TPA desk and assist with permitted queue or submission steps.</li>
            <li>Keep copies of submitted documents together for the family&apos;s records.</li>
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
                Share the hospital, insurer or TPA desk details and the paperwork stage.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>
                We check desk rules, authorisation, availability and charges. You decide whether to proceed.
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>
                We coordinate the confirmed task and share updates with the authorised contact.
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
              Associates do not approve claims, interpret policy coverage, or guarantee cashless approval or reimbursement amounts.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you get my claim approved faster? No. Approval timelines and decisions are controlled by the hospital TPA desk and the insurer.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=insurance">
              Request Insurance Paperwork Coordination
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
