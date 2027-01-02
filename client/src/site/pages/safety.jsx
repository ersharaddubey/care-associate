export default function PSafety() {
  return (
    <>
      <ca-comment data-v={"title: Safety Standards | Care Associate"} />
      <ca-comment data-v={"description: How Care Associate keeps hospital assistance non-clinical, accountable and respectful of hospital rules and patient privacy."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Safety</span>
            <h1>Clear limits. Accountable help.</h1>
            <p>
              Care Associate is built around non-clinical scope, hospital rules, patient privacy and honest communication — not medical claims or guaranteed outcomes.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book">Request assistance</a>
              <a className="btn btn-primary" href="/contact/">Contact us</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=900"
            alt="A supportive moment for patients and families"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Standards</span>
            <h2>How we keep work safe and limited</h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Non-clinical only</h3>
              <p>Associates do not examine, treat, prescribe or give medical advice. Clinical care stays with licensed professionals.</p>
            </article>
            <article className="detail-panel">
              <h3>Hospital rules</h3>
              <p>Visitor, pharmacy and counter rules of each hospital apply. We coordinate within what the facility allows.</p>
            </article>
            <article className="detail-panel">
              <h3>Authorisation</h3>
              <p>Collection of reports, medicines or documents requires appropriate patient or family authorisation.</p>
            </article>
            <article className="detail-panel">
              <h3>Privacy</h3>
              <p>Associates are expected to respect patient privacy and not seek unauthorised access to records.</p>
            </article>
            <article className="detail-panel">
              <h3>Verification</h3>
              <p>Associate registration and hospital coverage are reviewed. Approval does not guarantee task volume.</p>
            </article>
            <article className="detail-panel">
              <h3>Emergencies</h3>
              <p>For life-threatening emergencies, call <a href="tel:112">112</a>. Care Associate is not an emergency medical service.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Questions about safety?</h2>
          </div>
          <div className="actions">
            <a className="btn btn-primary" href="/faq/">FAQ</a>
            <a className="btn btn-primary" href="/contact/">Contact</a>
          </div>
        </div>
      </section>
    </>
  );
}
