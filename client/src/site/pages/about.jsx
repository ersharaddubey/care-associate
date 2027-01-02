export default function PAbout() {
  return (
    <>
      <ca-comment data-v={"title: About Care Associate | Our Story & Mission"} />
      <ca-comment data-v={"description: The story behind Care Associate and Somyalaya LLP — organised, non-medical hospital assistance for patients and families in India, with support for NRIs."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">About Care Associate</span>
            <h1>Hospitals are hard enough. The rest should not be.</h1>
            <p>
              Queues, counters, reports, pharmacy runs, admission forms and family coordination — a hospital visit is rarely just a doctor&apos;s appointment. Care Associate exists to make the practical side of that day clearer and less lonely.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/services/">Browse services</a>
              <a className="btn btn-primary" href="/contact/">Contact us</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=900"
            alt="Care Associate helping families with practical hospital coordination"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-2 gap-10 items-start">
          <div>
            <span className="eyebrow">Our story</span>
            <h2>It started with one too many long hospital days.</h2>
          </div>
          <div className="prose text-slate-600 leading-relaxed space-y-4">
            <p>
              A hospital visit is rarely just a doctor&apos;s appointment. Care Associate connects families with verified local associates for the practical, <strong>non-medical</strong> tasks, so you can stay with the person who matters.
            </p>
            <p>
              Legal name: <strong>SHARAD DUBEY</strong>. The Care Associate platform is operated by <strong>Somyalaya LLP</strong>. We serve families in India and NRIs arranging care for parents from abroad.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">What we do</span>
            <h2>Organised help for the practical side of hospital days</h2>
            <p>We coordinate non-clinical tasks. Clinical care stays with hospital staff and licensed providers.</p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Hospital logistics</h3>
              <p>Queues, tokens, registration, reports, pharmacy and paperwork coordination.</p>
            </article>
            <article className="detail-panel">
              <h3>Family support</h3>
              <p>Companionship, attendant relief and practical help so families are not alone.</p>
            </article>
            <article className="detail-panel">
              <h3>Clear boundaries</h3>
              <p>No medical advice, no guaranteed clinical outcomes, callback and verification where required.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">How we work</span>
            <h2>Transparent, accountable and limited to non-clinical help</h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>Verified associates</h3>
              <p>Local associates registered for specific cities and hospitals, reviewed by the platform.</p>
            </article>
            <article className="detail-panel">
              <h3>Task-based booking</h3>
              <p>You request a defined task; pricing and scope are shown before you confirm.</p>
            </article>
            <article className="detail-panel">
              <h3>Handover and updates</h3>
              <p>Authorised collection and clear handovers — not open-ended medical responsibility.</p>
            </article>
          </div>
          <div className="actions mt-8">
            <a className="btn btn-primary" href="/how-it-works/">How it works</a>
            <a className="btn btn-primary" href="/safety/">Safety standards</a>
          </div>
        </div>
      </section>
    </>
  );
}
