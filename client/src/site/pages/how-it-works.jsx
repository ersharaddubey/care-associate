export default function PHowItWorks() {
  return (
    <>
      <ca-comment data-v={"title: How Care Associate Works | Book non-medical hospital help"} />
      <ca-comment data-v={"description: How to request Care Associate help for queues, reports, pharmacy, paperwork and home support — step by step."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">How it works</span>
            <h1>From request to handover, in clear steps</h1>
            <p>
              Book a defined non-clinical task, confirm details, and track progress to authorised handover. Clinical decisions stay with the treating team.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book">Request assistance</a>
              <a className="btn btn-primary" href="/services/">Browse services</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&q=80&w=900"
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
            <span className="eyebrow">Steps</span>
            <h2>What happens when you book</h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>1. Choose the task</h3>
              <p>Pick a service page that matches the practical help you need — queue, reports, pharmacy, transfer and more.</p>
            </article>
            <article className="detail-panel">
              <h3>2. Share details</h3>
              <p>Hospital, timing, patient contact and any authorisation needed for collection or visitor rules.</p>
            </article>
            <article className="detail-panel">
              <h3>3. Confirm and pay</h3>
              <p>Review scope and price. Some requests need a short callback before confirmation.</p>
            </article>
            <article className="detail-panel">
              <h3>4. Track to handover</h3>
              <p>Follow updates and complete handover as agreed. Associates stay within the booked non-clinical scope.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Important limits</span>
            <h2>What we do not do</h2>
          </div>
          <ul className="prose text-slate-600 leading-relaxed list-disc pl-5 space-y-2 max-w-2xl">
            <li>No medical advice, diagnosis or treatment</li>
            <li>No guaranteed clinical outcomes</li>
            <li>No emergency medical response — call 112 for life-threatening emergencies</li>
            <li>No unauthorised access to patient records</li>
          </ul>
          <div className="actions mt-6">
            <a className="btn btn-primary" href="/safety/">Safety standards</a>
            <a className="btn btn-primary" href="/faq/">FAQ</a>
          </div>
        </div>
      </section>
    </>
  );
}
