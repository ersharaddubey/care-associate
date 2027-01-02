export default function PFaq() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate FAQ | Common questions"} />
      <ca-comment data-v={"description: Answers about Care Associate services, bookings, limits, safety and non-medical hospital assistance."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">FAQ</span>
            <h1>Common questions</h1>
            <p>
              Straight answers about what Care Associate does, what it does not do, and how bookings work.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book">Request assistance</a>
              <a className="btn btn-primary" href="/contact/">Still need help?</a>
            </div>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=900"
            alt="Frequently asked questions about Care Associate services"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap max-w-3xl space-y-8">
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">Is Care Associate a medical service?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              No. Care Associate provides <strong>non-medical</strong> hospital and home coordination help — queues, paperwork, authorised collection, companionship and logistics. Clinical care stays with hospital staff and licensed providers.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">Do you give medical advice or guarantee outcomes?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              No. We do not diagnose, prescribe, interpret reports clinically or guarantee treatment results. Associates follow the task scope you booked.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">How do I book?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              Choose a service, share the hospital and task details, complete any verification steps, and pay as shown. Some requests may need a callback before confirmation.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">Which hospitals are covered?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              Coverage depends on verified associates in each city. Check the hospital finder on the home page or <a href="/hospital-network/">hospital network</a> page, or contact us with your hospital name.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">Can someone book for a parent in another city?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              Yes, with the patient&apos;s or authorised family member&apos;s permission and a reachable contact for updates and handover.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">What about emergencies?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              For a life-threatening emergency, call <a href="tel:112">112</a> first. Care Associate is not an emergency medical service.
            </p>
          </div>
          <div>
            <h2 className="text-lg font-bold text-navy mb-2">How do I become an associate?</h2>
            <p className="text-slate-600 leading-relaxed m-0">
              Register via the app or dashboard, list cities and hospitals you can cover, and complete verification. Approval and task volume are not guaranteed — see <a href="/for-associates/">For associates</a>.
            </p>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>Need something else?</h2>
            <p>Browse services or talk to the team.</p>
          </div>
          <div className="actions">
            <a className="btn btn-primary" href="/services/">All services</a>
            <a className="btn btn-primary" href="/contact/">Contact</a>
            <a className="btn btn-primary" href="/how-it-works/">How it works</a>
          </div>
        </div>
      </section>
    </>
  );
}
