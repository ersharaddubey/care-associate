import LottieAnim from '../../../components/Lottie.jsx';

export default function PHome() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate | Trusted hospital assistance for patients and families"} />
      {" "}
      <ca-comment data-v={"description: Book hospital assistance for queues, reports, prescribed medicine pickup, paperwork and ambulance arrangements from Care Associate."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <div className="hero-copy">
          <span className="eyebrow">
            {"Non-medical hospital assistance"}
          </span>
          <h1>
            {"Your hospital visit, with a helping hand."}
          </h1>
          <img className="home-context-image" src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=80&w=1100" alt="Healthcare professional assisting a patient in a hospital" width="1100" height="560" fetchPriority="high" />
          <p className="hero-price">
            {"Token booking ₹500 flat · Queue assistance ₹1,500 / 8 hours + ₹250 per extra hour · Other services from ₹500"}
          </p>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">
              {"Book assistance "}
              <svg className="icon">
                <use href="#i-arrow" />
              </svg>
            </a>
            <a className="btn secondary" href="tel:+918922096699">
              <svg className="icon">
                <use href="#i-phone" />
              </svg>
              {"Call"}
            </a>
          </div>
          <p className="hero-assurance">
            {"For a life-threatening emergency, call "}
            <a href="tel:112">
              {"112"}
            </a>
            {" first."}
          </p>
        </div>
          <aside className="visit-card" aria-label="Example of a booked visit">
            <p className="visit-meta"><span>{"Queue assistance"}</span><span>{"Example"}</span></p>
            <p className="visit-fee">{"₹1,500"}<small>{" for 8 hours"}</small></p>
            <ol>
              <li><b>{"01"}</b>{"Tell us the task"}</li>
              <li><b>{"02"}</b>{"Verify and pay"}</li>
              <li><b>{"03"}</b>{"Track to handover"}</li>
            </ol>
          </aside>
        </div>
      </section>
      {" "}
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
          <img className="section-context-image" src="https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&q=75&w=1100" alt="Healthcare professional preparing diagnostic samples" width="1100" height="520" loading="lazy" />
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
          <LottieAnim name="tab" className="lottie-anim--tab" aria-hidden="true" />
          <div className="grid2">
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=70&w=700" alt="Hospital staff at work" width="700" height="360" loading="lazy" />
              <h3>
                {"Hospital assistance"}
              </h3>
              <p>
                {"OPD, appointments, queues, admission, insurance paperwork, reports, pharmacy, billing and discharge coordination."}
              </p>
              <a className="btn" href="/services/#hospital-assistance">
                {"Explore hospital services"}
              </a>
            </article>
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=70&w=700" alt="Caregiver supporting a patient" width="700" height="360" loading="lazy" />
              <h3>
                {"Home & recovery support"}
              </h3>
              <p>
                {"Bedside companionship, family relief, meal and essentials coordination, diagnostics, physiotherapy and travel planning."}
              </p>
              <a className="btn" href="/services/#home-recovery-support">
                {"Explore home services"}
              </a>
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
          <LottieAnim name="pagination" className="lottie-anim--pagination" aria-hidden="true" />
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <a className="svc-card" href="/bedside-attendant/">
              <img src={"https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=70&w=900"} alt="Caregiver providing non-medical bedside companionship" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-heart" /></svg></span>
                <h3>{"Bedside Non-Medical Attendant"}</h3>
                <p>{"Stable patients who need companionship and practical everyday help at the bedside."}</p>
              </div>
            </a>
            <a className="svc-card" href="/hospital-to-home-transfer/">
              <img src={"https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=70&w=900"} alt="Planned hospital-to-home transfer assistance" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-car" /></svg></span>
                <h3>{"Hospital-to-Home Transfer Assistance"}</h3>
                <p>{"Patients whose treating team has authorised discharge and whose family needs a planned ride home."}</p>
              </div>
            </a>
            <a className="svc-card" href="/post-hospital-home-preparation/">
              <img src={"https://images.unsplash.com/photo-1608979827489-2b855e79debe?auto=format&fit=crop&q=70&w=900"} alt="Home room preparation before hospital discharge" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-building" /></svg></span>
                <h3>{"Post-Hospital Home Preparation"}</h3>
                <p>{"Families preparing a patient's room and everyday essentials before a planned return home."}</p>
              </div>
            </a>
            <a className="svc-card" href="/family-attendant-relief/">
              <img src={"https://images.unsplash.com/photo-1773227059334-38d10a9075f2?auto=format&fit=crop&q=70&w=900"} alt="Family caregiver relief shift support" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-users" /></svg></span>
                <h3>{"Family Attendant Relief Shift"}</h3>
                <p>{"A family caregiver who needs a scheduled short break while a stable patient receives non-clinical company."}</p>
              </div>
            </a>
            <a className="svc-card" href="/patient-meal-tiffin/">
              <img src={"https://images.unsplash.com/photo-1773234005378-ceebf3c877b9?auto=format&fit=crop&q=70&w=900"} alt="Patient meal and tiffin coordination" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-drop" /></svg></span>
                <h3>{"Patient Meal & Tiffin Subscription"}</h3>
                <p>{"Patients recovering at home and families who need recurring meal delivery coordinated."}</p>
              </div>
            </a>
            <a className="svc-card" href="/laundry-essentials-pickup/">
              <img src={"https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=70&w=900"} alt="Laundry and essentials pickup service" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-clipboard" /></svg></span>
                <h3>{"Laundry & Essentials Pickup"}</h3>
                <p>{"Hospital attendants, older adults and recovering patients who need permitted personal items collected or delivered."}</p>
              </div>
            </a>
            <a className="svc-card" href="/medical-equipment-rental/">
              <img src={"https://images.unsplash.com/photo-1773227055624-07b515ba87c5?auto=format&fit=crop&q=70&w=900"} alt="Medical equipment rental coordination" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-card" /></svg></span>
                <h3>{"Medical Equipment Rental Coordination"}</h3>
                <p>{"Families whose treating clinician has specified a home-care or mobility device."}</p>
              </div>
            </a>
            <a className="svc-card" href="/home-diagnostic-booking/">
              <img src={"https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&q=70&w=900"} alt="Home diagnostic sample collection booking" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-check" /></svg></span>
                <h3>{"Home Diagnostic Booking"}</h3>
                <p>{"Patients with an existing test requisition who are eligible for home sample collection."}</p>
              </div>
            </a>
            <a className="svc-card" href="/elderly-companion-errands/">
              <img src={"https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=70&w=900"} alt="Elderly companion and routine errands support" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-umbrella" /></svg></span>
                <h3>{"Elderly Daily Companion & Errands"}</h3>
                <p>{"Older adults who want company and practical help with routine, low-risk errands."}</p>
              </div>
            </a>
            <a className="svc-card" href="/medical-document-digitisation/">
              <img src={"https://images.unsplash.com/photo-1706799191377-96a80beaee24?auto=format&fit=crop&q=70&w=900"} alt="Medical document digitisation and organisation" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-file" /></svg></span>
                <h3>{"Medical Document Digitisation"}</h3>
                <p>{"Patients and caregivers managing reports across multiple hospitals, specialists or cities."}</p>
              </div>
            </a>
            <a className="svc-card" href="/follow-up-reminder-coordination/">
              <img src={"https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?auto=format&fit=crop&q=70&w=900"} alt="Follow-up appointment reminder coordination" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-clock" /></svg></span>
                <h3>{"Follow-up Reminder & Coordination"}</h3>
                <p>{"Patients coordinating several appointment, test and report dates."}</p>
              </div>
            </a>
            <a className="svc-card" href="/prescription-refill-coordination/">
              <img src="/assets/slides/medicine-pharmacy.jpg" alt="Prescription refill coordination at a licensed pharmacy" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-pill" /></svg></span>
                <h3>{"Prescription Refill Coordination"}</h3>
                <p>{"Patients with a current valid prescription who need a repeat order coordinated."}</p>
              </div>
            </a>
            <a className="svc-card" href="/home-physiotherapy-booking/">
              <img src={"https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?auto=format&fit=crop&q=70&w=900"} alt="Home physiotherapy appointment booking" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-heart" /></svg></span>
                <h3>{"Home Physiotherapy Booking"}</h3>
                <p>{"Patients whose clinician has recommended home physiotherapy, including post-operative or mobility rehabilitation."}</p>
              </div>
            </a>
            <a className="svc-card" href="/outstation-patient-travel/">
              <img src="/assets/slides/hospital-corridor.jpg" alt="Outstation patient travel assistance" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-car" /></svg></span>
                <h3>{"Outstation Patient Travel Assistance"}</h3>
                <p>{"Patients and relatives travelling to another city for planned consultation, procedure or follow-up."}</p>
              </div>
            </a>
            <a className="svc-card" href="/blood-bank-availability/">
              <img src={"https://images.unsplash.com/photo-1725870953863-4ad4db0acfc2?auto=format&fit=crop&q=70&w=900"} alt="Blood bank availability coordination" loading="lazy" width="900" height="600" />
              <div>
                <span className="svc-ico"><svg className="icon"><use href="#i-drop" /></svg></span>
                <h3>{"Blood Bank Availability Coordination"}</h3>
                <p>{"Families directed by a hospital to contact authorised blood banks for a specified component."}</p>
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
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=70&w=700" alt="Older adult with a companion" width="700" height="360" loading="lazy" />
              <h3>{"Family lives in another city"}</h3>
              <p>{"Book help for a parent or relative, with their permission, and give a contact for updates and handover."}</p>
            </article>
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&q=70&w=700" alt="Healthcare coordination" width="700" height="360" loading="lazy" />
              <h3>{"One person, many counters"}</h3>
              <p>{"An associate can wait in a queue or collect reports while you stay with the patient."}</p>
            </article>
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=70&w=700" alt="Planned ride home after discharge" width="700" height="360" loading="lazy" />
              <h3>{"Coming home after discharge"}</h3>
              <p>{"Plan the ride, home setup, meals and follow-up reminders before discharge day."}</p>
            </article>
            <article className="detail-panel">
              <img className="panel-img" src="https://images.unsplash.com/photo-1773227059334-38d10a9075f2?auto=format&fit=crop&q=70&w=700" alt="Caregiver helping an elderly person" width="700" height="360" loading="lazy" />
              <h3>{"Elderly visiting alone"}</h3>
              <p>{"A companion helps them move between departments. Medical care stays with hospital staff."}</p>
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
            <img className="section-context-image app-context-image" src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=75&w=900" alt="Healthcare professional discussing care with a patient" width="900" height="480" loading="lazy" />
            <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">{"Download the app"}</a>
          </div>
          <div className="lottie-stack">
            <LottieAnim name="fab" className="lottie-anim--fab" aria-hidden="true" />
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
            <LottieAnim name="fav" className="lottie-anim--fav" aria-hidden="true" />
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
            <img className="section-context-image" src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=75&w=1100" alt="Healthcare team working together in a clinical setting" width="1100" height="520" loading="lazy" />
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
