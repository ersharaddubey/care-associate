export default function PHome() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate | Trusted hospital assistance for patients and families"} />
      {" "}
      <ca-comment data-v={"description: Book hospital assistance for queues, reports, prescribed medicine pickup, paperwork and ambulance arrangements from Care Associate."} />
      {" "}
      <section className="hero home home-hero">
        <div className="home-hero-grid max-w-7xl mx-auto px-6">
          <div className="home-hero-copy col-span-12 lg:col-span-6">
            <span className="eyebrow">{"Non-medical hospital assistance"}</span>
            <h1>{"A trusted companion for every hospital visit."}</h1>
            <p className="hero-intro">
              {"Practical, non-medical help for patients and families — from hospital queues and reports to everyday support at home."}
            </p>
            <p className="hero-price">
              {"Token booking ₹500 flat · Queue assistance ₹1,500 / 8 hours + ₹250 per extra hour · Other services from ₹500"}
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?next=book">
                {"Book assistance "}
                <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg>
              </a>
              <a className="btn secondary" href="tel:+918922096699">
                <svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg>
                {"Call"}
              </a>
            </div>
            <p className="hero-assurance">
              {"For a life-threatening emergency, call "}
              <a href="tel:112">{"112"}</a>
              {" first."}
            </p>
            <div className="home-hero-trust" aria-label="Care Associate service commitments">
              <div><strong>{"Non-medical support"}</strong><span>{"Practical help, not clinical care"}</span></div>
              <div><strong>{"Clear pricing"}</strong><span>{"Know the fee before booking"}</span></div>
              <div><strong>{"Family updates"}</strong><span>{"Stay informed during the task"}</span></div>
            </div>
          </div>
          <div className="home-hero-media col-span-12 lg:col-span-6">
            <img
              className="home-hero-photo"
              src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=85&w=1600"
              alt="An older adult sharing a warm, reassuring moment with a companion"
              width="1600"
              height="1200"
              fetchPriority="high"
            />
            <div className="home-hero-verification">
              <span className="home-hero-verified">
                <svg className="icon" aria-hidden="true"><use href="#i-shield" /></svg>
                {"Verified Care Associates"}
              </span>
              <p>{"Practical support with clear task updates for your family."}</p>
            </div>
          </div>
        </div>
      </section>
      <section className="tagline-reveal" aria-label="Care Associate support">
        <div className="wrap">
          <h2 data-word-reveal aria-label="Stay with your patient. We will help with the hospital tasks.">
            <span data-reveal-word aria-hidden="true">Stay</span>
            <span data-reveal-word aria-hidden="true">with</span>
            <span data-reveal-word aria-hidden="true">your</span>
            <span data-reveal-word aria-hidden="true">patient.</span>
            <span data-reveal-word aria-hidden="true">We</span>
            <span data-reveal-word aria-hidden="true">will</span>
            <span data-reveal-word aria-hidden="true">help</span>
            <span data-reveal-word aria-hidden="true">with</span>
            <span data-reveal-word aria-hidden="true">the</span>
            <span data-reveal-word aria-hidden="true">hospital</span>
            <span data-reveal-word aria-hidden="true">tasks.</span>
          </h2>
        </div>
      </section>
      {" "}
      <section className="section white compact" id="services">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Our services"}
            </span>
            <h2>
              {"One place for hospital and home assistance"}
            </h2>
            <p>
              {"Explore clear service pages by need. See exactly who each service is for, what it includes and what it does not include."}
            </p>
          </div>
          <div className="grid2">
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="/assets/slides/hospital-corridor.jpg" alt="Hospital staff at work" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>
                {"Hospital assistance"}
              </h3>
              <p>
                {"OPD, appointments, queues, admission, insurance paperwork, reports, pharmacy, billing and discharge coordination."}
              </p>
              <a className="btn" href="/services/#hospital-assistance">
                {"Explore hospital services"}
              </a>
            </div>
            </article>
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="https://images.unsplash.com/photo-1608979827489-2b855e79debe?auto=format&fit=crop&q=80&w=1100" alt="A prepared home room and everyday essentials for recovery" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>
                {"Home & recovery support"}
              </h3>
              <p>
                {"Bedside companionship, family relief, meal and essentials coordination, diagnostics, physiotherapy and travel planning."}
              </p>
              <a className="btn" href="/services/#home-recovery-support">
                {"Explore home services"}
              </a>
            </div>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section compact" id="home-care">
        <div className="wrap">
          <div className="section-head">
            <h2>
              {"Home and recovery services"}
            </h2>
            <p>
              {"Support before, during and after a hospital stay."}
            </p>
          </div>
          <div className="home-service-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
            <a className="home-service-card" href="/bedside-attendant/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-heart" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Bedside Non-Medical Attendant"}</h3>
                <ul className="home-service-points"><li>{"Companionship and practical everyday help for stable patients at the bedside."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/hospital-to-home-transfer/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-car" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Hospital-to-Home Transfer Assistance"}</h3>
                <ul className="home-service-points"><li>{"A planned ride home after the treating team has authorised discharge."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/post-hospital-home-preparation/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-building" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Post-Hospital Home Preparation"}</h3>
                <ul className="home-service-points"><li>{"Prepare the room and everyday essentials before a planned return home."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/family-attendant-relief/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-users" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Family Attendant Relief Shift"}</h3>
                <ul className="home-service-points"><li>{"A scheduled short break for a family caregiver while a stable patient has company."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/patient-meal-tiffin/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-heart" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Patient Meal & Tiffin Subscription"}</h3>
                <ul className="home-service-points"><li>{"Coordinate recurring meals for patients recovering at home."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/laundry-essentials-pickup/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-umbrella" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Laundry & Essentials Pickup"}</h3>
                <ul className="home-service-points"><li>{"Collect or deliver permitted personal items and everyday essentials."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/medical-equipment-rental/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-cross" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Medical Equipment Rental Coordination"}</h3>
                <ul className="home-service-points"><li>{"Coordinate clinician-specified home-care and mobility equipment."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/home-diagnostic-booking/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-clipboard" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Home Diagnostic Booking"}</h3>
                <ul className="home-service-points"><li>{"Arrange eligible home sample collection against an existing test requisition."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/elderly-companion-errands/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-users" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Elderly Daily Companion & Errands"}</h3>
                <ul className="home-service-points"><li>{"Company and practical help with routine, low-risk errands."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/medical-document-digitisation/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-file" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Medical Document Digitisation"}</h3>
                <ul className="home-service-points"><li>{"Organise reports shared across hospitals, specialists and cities."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/follow-up-reminder-coordination/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-clock" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Follow-up Reminder & Coordination"}</h3>
                <ul className="home-service-points"><li>{"Keep appointment, test and report dates organised."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/prescription-refill-coordination/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-pill" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Prescription Refill Coordination"}</h3>
                <ul className="home-service-points"><li>{"Coordinate repeat orders against a current valid prescription."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/home-physiotherapy-booking/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-check" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Home Physiotherapy Booking"}</h3>
                <ul className="home-service-points"><li>{"Arrange home physiotherapy recommended by the treating clinician."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/outstation-patient-travel/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-pin" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Outstation Patient Travel Assistance"}</h3>
                <ul className="home-service-points"><li>{"Plan travel for consultations, procedures and follow-up visits."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
            <a className="home-service-card" href="/blood-bank-availability/">
              <span className="home-service-icon" aria-hidden="true">
                <svg className="icon"><use href="#i-drop" /></svg>
              </span>
              <div className="home-service-copy">
                <h3>{"Blood Bank Availability Coordination"}</h3>
                <ul className="home-service-points"><li>{"Contact authorised blood banks for a hospital-specified component."}</li></ul>
                <span className="home-service-more">{"Explore service"} <svg className="icon" aria-hidden="true"><use href="#i-arrow" /></svg></span>
              </div>
            </a>
          </div>
          <p className="mt-6">
            <a className="btn secondary" href="/services/">View all services</a>
          </p>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>{"When can we help?"}</h2>
          </div>
          <div className="home-story-grid grid grid-cols-1 md:grid-cols-2 gap-5">
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=80&w=1100" alt="A caregiver offering practical support to an older patient at home" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>{"Family lives in another city"}</h3>
              <p>{"Book help for a parent or relative, with their permission, and give a contact for updates and handover."}</p>
                        </div>
            </article>
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="https://images.unsplash.com/photo-1706799191377-96a80beaee24?auto=format&fit=crop&q=80&w=1100" alt="Healthcare coordination" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>{"One person, many counters"}</h3>
              <p>{"An associate can wait in a queue or collect reports while you stay with the patient."}</p>
                        </div>
            </article>
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=80&w=1100" alt="Planned ride home after discharge" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>{"Coming home after discharge"}</h3>
              <p>{"Plan the ride, home setup, meals and follow-up reminders before discharge day."}</p>
                        </div>
            </article>
            <article className="detail-panel home-image-card p-0">
              <img className="panel-img p-0" src="https://images.unsplash.com/photo-1773227059334-38d10a9075f2?auto=format&fit=crop&q=80&w=1100" alt="Caregiver helping an elderly person" width="700" height="360" loading="lazy" />
              <div className="home-image-card-content p-6">
              <h3>{"Elderly visiting alone"}</h3>
              <p>{"A companion helps them move between departments. Medical care stays with hospital staff."}</p>
                        </div>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white" id="get-app">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <h2>{"Get the Care Associate app"}</h2>
            <p>{"Book help, follow your booking and apply to work as a Care Associate from your Android phone. Scan the QR code or use the button."}</p>
            <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">{"Download the app"}</a>
          </div>
          <div className="app-qr-wrap">
            <img className="max-w-full h-auto rounded-xl border border-[#d9e5f1]" src="/assets/app-qr.png" alt="QR code for the Care Associate app on Google Play" width="220" height="220" />
          </div>
        </div>
      </section>
      {" "}
      <section className="section compact" id="hospitals">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">{"Service availability"}</span>
            <h2>{"Find a covered hospital"}</h2>
            <p>{"Pick your city to see hospitals currently covered by verified Care Associates."}</p>
            <img className="section-context-image" src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=75&w=1100" alt="Modern hospital reception and patient services area" width="1100" height="520" loading="lazy" />
          </div>
          <div className="hospitals-pulse">
          </div>
          <div className="hospital-finder" id="hospital-finder">
            <label htmlFor="hospitalCity">{"Your city"}</label>
            <div className="city-chips" role="group" aria-label="Popular cities">
              <button type="button" className="city-chip" data-city="Delhi">{"Delhi"}</button>
              <button type="button" className="city-chip" data-city="Gurugram">{"Gurugram"}</button>
              <button type="button" className="city-chip" data-city="Noida">{"Noida"}</button>
              <button type="button" className="city-chip" data-city="Faridabad">{"Faridabad"}</button>
              <button type="button" className="city-chip" data-city="Ghaziabad">{"Ghaziabad"}</button>
              <button type="button" className="city-chip" data-city="Varanasi">{"Varanasi"}</button>
            </div>
            <div className="hospital-search-row">
              <input id="hospitalCity" type="text" placeholder="Or type your city" autoComplete="address-level2" />
              <button className="btn" id="findHospitals" type="button">{"Find hospitals"}</button>
            </div>
            <p id="hospitalResults" aria-live="polite">{"Pick a city to check current coverage."}</p>
          </div>
          <p className="mt-4">
            <a className="btn secondary" href="/hospital-network/">View hospital network</a>
          </p>
        </div>
      </section>
      {" "}
      <section className="section white compact">
        <div className="wrap">
          <div className="section-head">
            <h2>{"Safe and accountable"}</h2>
            <p>{"Non-clinical hospital assistance with clear limits. Clinical care stays with hospital staff and licensed providers."}</p>
          </div>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">{"Book assistance"}</a>
            <a className="btn secondary" href="/safety/">{"Safety standards"}</a>
            <a className="btn secondary" href="/contact/">{"Contact us"}</a>
            <a className="btn secondary" href="tel:+918922096699">{"Call +91 89220 96699"}</a>
          </div>
        </div>
      </section>
    </>
  );
}
