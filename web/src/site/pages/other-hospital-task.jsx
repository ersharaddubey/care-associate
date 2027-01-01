export default function POtherHospitalTask() {
  return (
    <>
      <ca-comment data-v={"title: Other Hospital Administrative Task | Care Associate"} />
      <ca-comment data-v={"description: For a specific non-clinical hospital errand not listed elsewhere. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Other Hospital Administrative Task</h1>
            <p>
              For a specific non-clinical hospital errand that is not listed under our other services.
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book&service=other">
                Request this service
              </a>
              <a className="btn secondary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We check whether the task is non-clinical and permitted, then confirm scope, authorisation and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=900"
            alt="Administrative coordination for a specific non-clinical hospital errand"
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
              Families with a clear, time-bound administrative task inside the hospital that does not fit our named service list.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                We review the exact task, confirm it is non-clinical and permitted, then agree scope before any work starts.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Covers one-off errands without forcing them into a mismatched service category.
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
              Only tasks that stay within non-clinical, hospital-permitted bounds are accepted.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Describe the exact task and deadline</li>
            <li>We check whether it is non-clinical and permitted</li>
            <li>Agree scope, authorisation and charges</li>
            <li>Share completion or handover update</li>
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
              <p>Describe the hospital, the exact errand and any deadline or authorisation you already have.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We verify the task is permitted and non-clinical, then share charges for your approval.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We complete the confirmed task and share a handover update with the authorised contact.</p>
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
              Clinical tasks, emergency response, consent on behalf of the patient, or anything the hospital forbids are not accepted.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Will every custom request be accepted? No. Only non-clinical, permitted tasks with clear authorisation are taken up.
            </p>
          </article>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book&service=other">
              Request Other Hospital Administrative Task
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
