import TextPressure from '../../../components/TextPressure';
import TaglineReveal from '../../../components/TaglineReveal';
export default function PHome() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate | Trusted hospital assistance for patients and families"} />
      {" "}
      <ca-comment data-v={"description: Book hospital assistance for queues, reports, prescribed medicine pickup, paperwork and ambulance arrangements from Care Associate."} />
      {" "}
      <section className="hp-sec editorial-hero">
        <div className="editorial-hero-backdrop" aria-hidden="true">
          <img src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=85&w=1800" alt="" width="1800" height="1100" fetchPriority="high" />
        </div>
        <div className="editorial-hero-inner">
          <div className="editorial-hero-copy">
            <span className="eyebrow">Non-medical hospital assistance</span>
            <h1>Care that makes hospital days feel easier.</h1>
            <p>Practical, non-medical help for patients and families in Varanasi — from hospital queues and reports to everyday support at home.</p>
            <p className="hero-assurance">Clear tasks. Thoughtful support. Family updates.</p>
            <div className="actions">
              <a className="button" href="/dashboard/?next=book">Book assistance</a>
              <a className="button" href="tel:+918922096699">Call +91 89220 96699</a>
            </div>
          </div>
          <div className="editorial-hero-cards" aria-label="Popular Care Associate services">
            <a className="editorial-hero-card" href="/queue-assistance/">
              <span className="editorial-card-symbol" aria-hidden="true">◉</span>
              <strong>Queue Assistance</strong>
              <small>Help with hospital counters and waiting lines.</small>
              <span className="editorial-card-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="editorial-hero-card" href="/reports-collection/">
              <span className="editorial-card-symbol" aria-hidden="true">▤</span>
              <strong>Reports &amp; Documents</strong>
              <small>Authorised collection and paperwork support.</small>
              <span className="editorial-card-arrow" aria-hidden="true">↗</span>
            </a>
            <a className="editorial-hero-card editorial-hero-card-primary" href="/dashboard/?next=book">
              <span className="editorial-card-symbol" aria-hidden="true">▦</span>
              <strong>Book Assistance</strong>
              <small>Tell us what help you need.</small>
              <span className="editorial-card-arrow" aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
      <section className="hp-sec hp-mint tagline-reveal" aria-label="Care Associate support">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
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
      <section className="hp-sec" id="services">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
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
          <div className="home-media-grid">
            <article className="home-media-card">
              <img className="home-media-img" src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=80&w=1100" alt="A caregiver offering practical support to an older patient" width="700" height="360" loading="lazy" />
              <div className="home-media-body">
              <h3>
                {"Hospital assistance"}
              </h3>
              <p>
                {"OPD, appointments, queues, admission, insurance paperwork, reports, pharmacy, billing and discharge coordination."}
              </p>
              <a className="button" href="/services/#hospital-assistance">
                {"Explore hospital services"}
              </a>
            </div>
            </article>
            <article className="home-media-card">
              <img className="home-media-img" src="https://images.unsplash.com/photo-1608979827489-2b855e79debe?auto=format&fit=crop&q=80&w=1100" alt="A prepared home room and everyday essentials for recovery" width="700" height="360" loading="lazy" />
              <div className="home-media-body">
              <h3>
                {"Home & recovery support"}
              </h3>
              <p>
                {"Bedside companionship, family relief, meal and essentials coordination, diagnostics, physiotherapy and travel planning."}
              </p>
              <a className="button" href="/services/#home-recovery-support">
                {"Explore home services"}
              </a>
            </div>
            </article>
          </div>
          <div className="home-services-all">
            <a className="button" href="/services/">{"View all services"}</a>
          </div>
        </div>
      </section>
      {" "}
      <section className="hp-sec hp-alt" id="home-care">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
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
          </div>
          <details className="mt-6">
            <summary className="button">Show 9 more services</summary>
            <div className="home-service-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 mt-6">
              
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
          </details>
          <p className="mt-6">
            <a className="button button" href="/services/">View all services</a>
          </p>
        </div>
      </section>
      {" "}
      <section className="hp-sec">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="section-head">
            <TextPressure as="h2" text="When can we help?" minWeight={450} minWidth={80} />
          </div>
          <div className="home-story-grid" tabIndex={0} role="region" aria-label="When we can help, swipe to see more">
            <article className="home-story-card">
              <span className="home-service-icon" aria-hidden="true"><svg className="icon"><use href="#i-pin" /></svg></span>
              <div>
              <h3>{"Family lives in another city"}</h3>
              <p>{"Book help for a parent or relative, with their permission, and give a contact for updates and handover."}</p>
                        </div>
            </article>
            <article className="home-story-card">
              <span className="home-service-icon" aria-hidden="true"><svg className="icon"><use href="#i-clock" /></svg></span>
              <div>
              <h3>{"One person, many counters"}</h3>
              <p>{"An associate can wait in a queue or collect reports while you stay with the patient."}</p>
                        </div>
            </article>
            <article className="home-story-card">
              <span className="home-service-icon" aria-hidden="true"><svg className="icon"><use href="#i-car" /></svg></span>
              <div>
              <h3>{"Coming home after discharge"}</h3>
              <p>{"Plan the ride, home setup, meals and follow-up reminders before discharge day."}</p>
                        </div>
            </article>
            <article className="home-story-card">
              <span className="home-service-icon" aria-hidden="true"><svg className="icon"><use href="#i-users" /></svg></span>
              <div>
              <h3>{"Elderly visiting alone"}</h3>
              <p>{"A companion helps them move between departments. Medical care stays with hospital staff."}</p>
                        </div>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="hp-sec hp-alt" id="get-app">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <h2>{"Get the Care Associate app"}</h2>
            <p>{"Book help, follow your booking and apply to work as a Care Associate from your Android phone. Scan the QR code or use the button."}</p>
            <a className="button" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">{"Download the app"}</a>
          </div>
          <div className="app-qr-wrap">
            <img className="max-w-full h-auto rounded-xl border border-[#d9e5f1]" src="/assets/app-qr.png" alt="QR code for the Care Associate app on Google Play" width="220" height="220" />
          </div>
        </div>
      </section>
      {" "}
      <section className="hp-sec" id="hospitals">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="section-head">
            <span className="eyebrow">{"Service availability"}</span>
            <h2>{"Find a covered hospital"}</h2>
            <p>{"Pick your city to see hospitals currently covered by verified Care Associates."}</p>
          </div>
          <div className="hospitals-pulse">
          </div>
          <div className="hospital-finder" id="hospital-finder">
            <label htmlFor="hospitalCity">{"Your city"}</label>
            <div className="city-chips" role="group" aria-label="Popular cities">
              <button type="button" className="button" data-city="Delhi">{"Delhi"}</button>
              <button type="button" className="button" data-city="Gurugram">{"Gurugram"}</button>
              <button type="button" className="button" data-city="Noida">{"Noida"}</button>
              <button type="button" className="button" data-city="Faridabad">{"Faridabad"}</button>
              <button type="button" className="button" data-city="Ghaziabad">{"Ghaziabad"}</button>
              <button type="button" className="button" data-city="Varanasi">{"Varanasi"}</button>
            </div>
            <div className="hospital-search-row">
              <input id="hospitalCity" type="text" placeholder="Or type your city" autoComplete="address-level2" />
              <button className="button" id="findHospitals" type="button">{"Find hospitals"}</button>
            </div>
            <p id="hospitalResults" aria-live="polite">{"Pick a city to check current coverage."}</p>
          </div>
          <p className="mt-4">
            <a className="button button" href="/hospital-network/">View hospital network</a>
          </p>
        </div>
      </section>
      {" "}
      <section className="hp-sec hp-alt">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="section-head">
            <h2>{"Safe and accountable"}</h2>
            <p>{"Non-clinical hospital assistance with clear limits. Clinical care stays with hospital staff and licensed providers."}</p>
          </div>
          <div className="actions">
            <a className="button" href="/dashboard/?next=book">{"Book assistance"}</a>
            <a className="button button" href="/safety/">{"Safety standards"}</a>
            <a className="button button" href="/contact/">{"Contact us"}</a>
            <a className="button button" href="tel:+918922096699">{"Call +91 89220 96699"}</a>
          </div>
        </div>
      </section>
      <TaglineReveal />
    </>
  );
}
