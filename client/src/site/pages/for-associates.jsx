export default function PForAssociates() {
  return (
    <>
      <ca-comment data-v={"title: For Care Associates | Register to help families"} />
      <ca-comment data-v={"description: Register as a Care Associate to provide non-clinical hospital assistance in your city. Approval and task volume are not guaranteed."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">For associates</span>
            <h1>Help families with practical hospital support</h1>
            <p>
              Register to offer non-clinical assistance — queues, counters, reports, pharmacy handovers and agreed logistics — in hospitals and cities you can genuinely cover.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?auth=register">Register as an associate</a>
              <a className="btn btn-primary" href="/contact/">Ask a question</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1582461683408-8e3bca6d05d4?auto=format&fit=crop&q=80&w=900"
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
            <span className="eyebrow">What the role involves</span>
            <h2>Be the reliable person for practical details</h2>
            <p>Associates may receive requests based on registered city, hospital coverage and availability.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Queue and counters</h3>
              <p>Help with tokens, queues and navigating hospital counters.</p>
            </article>
            <article className="detail-panel">
              <h3>Reports and pharmacy</h3>
              <p>Collect and hand over reports or prescribed medicines as authorised.</p>
            </article>
            <article className="detail-panel">
              <h3>Companionship logistics</h3>
              <p>Non-clinical accompaniment and agreed practical support within scope.</p>
            </article>
            <article className="detail-panel">
              <h3>Clear handovers</h3>
              <p>Update the family contact and complete task handovers as booked.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-2 gap-10">
          <div>
            <span className="eyebrow">Registration steps</span>
            <h2>Set up your profile with the right details</h2>
          </div>
          <ol className="prose text-slate-600 leading-relaxed list-decimal pl-5 space-y-2">
            <li>Register with your name, email, mobile number and city.</li>
            <li>Add the hospitals where you can provide services, including each hospital&apos;s city.</li>
            <li>Provide the requested payout details and documents through the secure registration flow.</li>
            <li>Wait for the platform&apos;s review and any required verification before accepting work.</li>
          </ol>
        </div>
        <div className="wrap mt-6">
          <p className="text-slate-600">Only list hospitals where you can genuinely attend and follow their visitor and service rules.</p>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <h2>Professional conduct matters</h2>
            <p>
              Respect patient privacy, follow hospital rules, never provide medical advice and never request or accept unauthorised access to patient records.
            </p>
          </div>
          <div className="notice flex gap-3 items-start max-w-3xl">
            <span className="text-sm text-slate-600 leading-relaxed">
              Registration does not guarantee approval, a particular number of tasks or a fixed income. Work availability depends on customer demand, location, hospital coverage and platform review.
            </span>
          </div>
          <div className="actions mt-6">
            <a className="btn btn-primary" href="/dashboard/?auth=register">Start registration</a>
            <a className="btn btn-primary" href="/safety/">Safety standards</a>
          </div>
        </div>
      </section>
    </>
  );
}
