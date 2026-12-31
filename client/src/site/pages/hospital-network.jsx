<!--title: Hospital & Patient Support Network | Care Associate-->
<!--description: Arrange non-medical hospital assistance, patient companionship and home support, or register interest as a local Care Associate. Hospital partnerships welcome.-->
export default function PHospitalNetwork() {
  return (
    <>
      <ca-comment data-v={"title: Hospital & Patient Support Network | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Arrange non-medical hospital assistance, patient companionship and home support, or register interest as a local Care Associate. Hospital partnerships welcome."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <span className="eyebrow">Hospital & patient support network</span>
          <h1>Practical support for patients. Meaningful local work for people.</h1>
          <p>Care Associate connects patients and families with coordinated, non-clinical help around hospital visits and everyday recovery needs. We also welcome hospitals, clinics and qualified care providers interested in working together.</p>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">Request patient support</a>
            <a className="btn secondary" href="/for-associates/">Explore associate work</a>
          </div>
          <p className="hero-assurance">Service availability, scope and charges are confirmed before any request is accepted.</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">One network, three ways to participate</span>
            <h2>Support that brings people together</h2>
            <p>Choose the path that matches your role. Each request is reviewed for location, availability and service eligibility.</p>
          </div>
          <div className="grid3">
            <article className="tile">
              <h3>Patients & families</h3>
              <p>Get help with hospital navigation, queues, paperwork, authorised report collection, pharmacy errands and non-clinical companionship.</p>
              <a className="text-link" href="/services/">Explore patient services →</a>
            </article>
            <article className="tile">
              <h3>Local Care Associates</h3>
              <p>Register your city, hospital coverage, availability and relevant experience for suitable non-clinical tasks.</p>
              <a className="text-link" href="/for-associates/">Learn about associate registration →</a>
            </article>
            <article className="tile">
              <h3>Hospitals & care partners</h3>
              <p>Discuss patient-navigation support, permitted administrative assistance or a qualified-provider partnership.</p>
              <a className="text-link" href="/contact/">Discuss a partnership →</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Support categories</span>
            <h2>Help across the patient journey</h2>
            <p>From the first hospital visit to the journey home, families can request practical assistance within clearly defined service limits.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Hospital visit assistance</h3>
              <p>OPD registration, token and queue coordination, appointment desk support and navigation between departments.</p>
              <a className="text-link" href="/queue-assistance/">View hospital assistance →</a>
            </article>
            <article className="detail-panel">
              <h3>Reports, records & pharmacy</h3>
              <p>Patient-authorised collection of ready reports, records and prescribed medicines, with clear handover.</p>
              <a className="text-link" href="/reports-collection/">View collection support →</a>
            </article>
            <article className="detail-panel">
              <h3>Patient companion</h3>
              <p>Non-clinical accompaniment, agreed family updates and practical help during a hospital visit.</p>
              <a className="text-link" href="/patient-companion/">View companion support →</a>
            </article>
            <article className="detail-panel">
              <h3>Admission & discharge coordination</h3>
              <p>Help with permitted desk processes, documents, billing navigation and planned discharge logistics.</p>
              <a className="text-link" href="/admission-support/">View admission support →</a>
            </article>
            <article className="detail-panel">
              <h3>Home & elderly support</h3>
              <p>Non-clinical companionship, routine errands, essentials coordination and family caregiver relief.</p>
              <a className="text-link" href="/elderly-companion-errands/">View home support →</a>
            </article>
            <article className="detail-panel">
              <h3>Qualified healthcare services</h3>
              <p>Clinical care and procedures are not assigned as ordinary associate tasks. Requests are referred for a callback and require an appropriately qualified provider.</p>
              <a className="text-link" href="/contact/">Request a qualified-provider callback →</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap split">
          <div>
            <span className="eyebrow">How the network works</span>
            <h2>A clear request, a suitable match, an agreed task</h2>
            <p>We aim to make each support request understandable before it proceeds.</p>
          </div>
          <div className="prose">
            <ol>
              <li><strong>Share the requirement.</strong> Tell us the task, hospital or location, preferred date and contact details.</li>
              <li><strong>Check coverage and eligibility.</strong> The team reviews whether the task is supported and whether an eligible associate or partner is available.</li>
              <li><strong>Confirm the details.</strong> Scope, timing and charges are shared before confirmation. Do not assume a request is accepted until confirmed.</li>
              <li><strong>Coordinate the support.</strong> The assigned person completes only the agreed task and follows the required handover process.</li>
            </ol>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Safety comes first</span>
            <h2>Clear boundaries protect patients and associates</h2>
          </div>
          <div className="grid3">
            <article className="tile">
              <h3>Identity & eligibility review</h3>
              <p>Associate registration is subject to profile review and any required document or eligibility checks. Registration does not guarantee approval or work.</p>
            </article>
            <article className="tile">
              <h3>Respect for patient privacy</h3>
              <p>Patient records and reports must only be accessed, collected or shared with proper patient or authorised-representative permission.</p>
            </article>
            <article className="tile">
              <h3>No unqualified clinical work</h3>
              <p>Associates must not diagnose, prescribe, administer medication or perform clinical procedures. Clinical requests require qualified professionals and separate confirmation.</p>
            </article>
          </div>
          <p className="hero-assurance">Care Associate is not an emergency medical service. For a life-threatening emergency in India, call 112 immediately.</p>
        </div>
      </section>

      <section className="band">
        <div className="wrap bandrow">
          <div>
            <h2>Build a more supportive patient journey</h2>
            <p>Patients can request assistance, local people can register interest, and healthcare organisations can discuss a partnership.</p>
          </div>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">Request support</a>
            <a className="btn secondary" href="/contact/">Contact our team</a>
          </div>
        </div>
      </section>
    </>
  );
}
