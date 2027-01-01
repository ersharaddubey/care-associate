export default function PHospitalNetwork() {
  return (
    <>
      <ca-comment data-v={"title: Hospital & Patient Support Network | Care Associate"} />
      <ca-comment data-v={"description: Arrange non-medical hospital assistance, patient companionship and home support, or register interest as a local Care Associate. Hospital partnerships welcome."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital &amp; patient support network</span>
            <h1>Practical support for patients. Meaningful local work for people.</h1>
            <p>
              Care Associate connects patients and families with coordinated, non-clinical help around hospital visits and everyday recovery needs. We also welcome hospitals, clinics and qualified care providers interested in working together.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book">Request patient support</a>
              <a className="btn btn-primary" href="/for-associates/">Explore associate work</a>
            </div>
            <p className="hero-assurance">
              Service availability, scope and charges are confirmed before any request is accepted.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1540569014015-19a7be504e3a?auto=format&fit=crop&q=80&w=900"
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
            <span className="eyebrow">One network, three ways to participate</span>
            <h2>Support that brings people together</h2>
            <p>Choose the path that matches your role. Each request is reviewed for location, availability and service eligibility.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Patients &amp; families</h3>
              <p>Get help with hospital navigation, queues, paperwork, authorised report collection, pharmacy errands and non-clinical companionship.</p>
              <a className="text-link" href="/services/">Explore patient services →</a>
            </article>
            <article className="detail-panel">
              <h3>Local Care Associates</h3>
              <p>Register your city, hospital coverage, availability and relevant experience for suitable non-clinical tasks.</p>
              <a className="text-link" href="/for-associates/">Learn about associate registration →</a>
            </article>
            <article className="detail-panel">
              <h3>Hospitals &amp; care partners</h3>
              <p>Discuss coverage, referral pathways and how non-clinical support can complement existing patient services.</p>
              <a className="text-link" href="/contact/">Contact the partnership team →</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How the network works</span>
            <h2>A clear request, a suitable match, an agreed task</h2>
            <p>We aim to make each support request understandable before it proceeds.</p>
          </div>
          <ol className="prose text-slate-600 leading-relaxed list-decimal pl-5 space-y-3 max-w-3xl">
            <li><strong>Share the requirement.</strong> Tell us the task, hospital or location, preferred date and contact details.</li>
            <li><strong>Check coverage and eligibility.</strong> The team reviews whether the task is supported and whether an eligible associate or partner is available.</li>
            <li><strong>Confirm the details.</strong> Scope, timing and charges are shared before confirmation. Do not assume a request is accepted until confirmed.</li>
            <li><strong>Coordinate the support.</strong> The assigned person completes only the agreed task and follows the required handover process.</li>
          </ol>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Safety comes first</span>
            <h2>Clear boundaries protect patients and associates</h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Identity &amp; eligibility review</h3>
              <p>Associate registration is subject to profile review and any required document or eligibility checks. Registration does not guarantee approval or work.</p>
            </article>
            <article className="detail-panel">
              <h3>Respect for patient privacy</h3>
              <p>Patient records and reports must only be accessed, collected or shared with proper patient or authorised-representative permission.</p>
            </article>
            <article className="detail-panel">
              <h3>No unqualified clinical work</h3>
              <p>Associates must not diagnose, prescribe, administer medication or perform clinical procedures. Clinical requests require qualified professionals and separate confirmation.</p>
            </article>
          </div>
          <p className="hero-assurance mt-6">
            Care Associate is not an emergency medical service. For a life-threatening emergency in India, call <a href="tel:112">112</a> immediately.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Build a more supportive patient journey</h2>
            <p>Whether you need help today, want to work as an associate, or represent a hospital — start with a clear request.</p>
          </div>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book">Request support</a>
            <a className="btn btn-primary" href="/for-associates/">Register as associate</a>
            <a className="btn btn-primary" href="/contact/">Contact partnerships</a>
          </div>
        </div>
      </section>
    </>
  );
}
