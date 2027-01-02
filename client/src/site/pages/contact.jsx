export default function PContact() {
  return (
    <>
      <ca-comment data-v={"title: Contact Care Associate | Talk to our team"} />
      <ca-comment data-v={"description: Call, email or request a callback from Care Associate for hospital assistance and home-support questions. Not for medical emergencies."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Contact</span>
            <h1>Talk to the Care Associate team</h1>
            <p>
              Questions about services, coverage, bookings or associate registration — we are here for non-clinical coordination support. For a life-threatening emergency, call <a href="tel:112">112</a> first.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="tel:+918922096699">Call +91 89220 96699</a>
              <a className="btn btn-primary" href="/dashboard/?next=book">Request assistance</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?auto=format&fit=crop&q=80&w=900"
            alt="Contact Care Associate for hospital assistance questions"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Reach us</span>
            <h2>Phone, email and booking</h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Phone</h3>
              <p>
                <a href="tel:+918922096699">+91 89220 96699</a>
              </p>
              <p className="text-sm text-slate-600">For service questions and booking help. Not a medical helpline.</p>
            </article>
            <article className="detail-panel">
              <h3>Email</h3>
              <p>
                <a href="mailto:hello@careassociate.in">hello@careassociate.in</a>
              </p>
              <p className="text-sm text-slate-600">We aim to respond during business hours on working days.</p>
            </article>
            <article className="detail-panel">
              <h3>Book online</h3>
              <p>
                <a className="btn btn-primary" href="/dashboard/?next=book">Request assistance</a>
              </p>
              <p className="text-sm text-slate-600 mt-2">Choose a service, share details and complete verification as prompted.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Before you write</span>
            <h2>Helpful details to include</h2>
          </div>
          <ul className="prose text-slate-600 leading-relaxed list-disc pl-5 space-y-2 max-w-2xl">
            <li>City and hospital (if known)</li>
            <li>The practical task you need help with</li>
            <li>Preferred date or time window</li>
            <li>A reachable mobile number for callbacks</li>
          </ul>
          <p className="text-slate-600 mt-4 max-w-2xl">
            We do not provide medical advice, diagnose conditions or guarantee clinical outcomes. Associates help with authorised, non-clinical logistics only.
          </p>
          <div className="actions mt-6">
            <a className="btn btn-primary" href="/faq/">Read FAQs</a>
            <a className="btn btn-primary" href="/services/">Browse services</a>
          </div>
        </div>
      </section>
    </>
  );
}
