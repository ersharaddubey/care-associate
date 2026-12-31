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
            <article className="detail-panel">
              <h3>
                {"Hospital assistance"}
              </h3>
              <p>
                {"OPD, appointments, queues, admission, insurance paperwork, reports, pharmacy, billing and discharge coordination."}
              </p>
              <a className="btn" href="/how-it-works/">
                {"Explore hospital services"}
              </a>
            </article>
            <article className="detail-panel">
              <h3>
                {"Home & recovery support"}
              </h3>
              <p>
                {"Bedside companionship, family relief, meal and essentials coordination, diagnostics, physiotherapy and travel planning."}
              </p>
              <a className="btn" href="#home-care">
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
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <a className="svc-card" href="/bedside-attendant/">
              <img src={"https://images.unsplash.com/photo-1765896387387-0538bc9f997e?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Bedside Non-Medical Attendant"}
                </h3>
                <p>
                  {"Stable patients who need companionship and practical everyday help at the bedside."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/hospital-to-home-transfer/">
              <img src={"https://images.unsplash.com/photo-1543333995-a78aea2eee50?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Hospital-to-Home Transfer Assistance"}
                </h3>
                <p>
                  {"Patients whose treating team has authorised discharge and whose family needs a planned ride home."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/post-hospital-home-preparation/">
              <img src={"https://images.unsplash.com/photo-1608979827489-2b855e79debe?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Post-Hospital Home Preparation"}
                </h3>
                <p>
                  {"Families preparing a patient's room and everyday essentials before a planned return home."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/family-attendant-relief/">
              <img src={"https://images.unsplash.com/photo-1773227059334-38d10a9075f2?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Family Attendant Relief Shift"}
                </h3>
                <p>
                  {"A family caregiver who needs a scheduled short break while a stable patient receives non-clinical company."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/patient-meal-tiffin/">
              <img src={"https://images.unsplash.com/photo-1773234005378-ceebf3c877b9?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Patient Meal & Tiffin Subscription"}
                </h3>
                <p>
                  {"Patients recovering at home and families who need recurring meal delivery coordinated."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/laundry-essentials-pickup/">
              <img src={"https://images.unsplash.com/photo-1584515933487-779824d29309?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Laundry & Essentials Pickup"}
                </h3>
                <p>
                  {"Hospital attendants, older adults and recovering patients who need permitted personal items collected or delivered."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/medical-equipment-rental/">
              <img src={"https://images.unsplash.com/photo-1773227055624-07b515ba87c5?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Medical Equipment Rental Coordination"}
                </h3>
                <p>
                  {"Families whose treating clinician has specified a home-care or mobility device."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/home-diagnostic-booking/">
              <img src={"https://images.unsplash.com/photo-1631815590058-860e4f83c1e8?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Home Diagnostic Booking"}
                </h3>
                <p>
                  {"Patients with an existing test requisition who are eligible for home sample collection."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/elderly-companion-errands/">
              <img src={"https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Elderly Daily Companion & Errands"}
                </h3>
                <p>
                  {"Older adults who want company and practical help with routine, low-risk errands."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/medical-document-digitisation/">
              <img src={"https://images.unsplash.com/photo-1706799191377-96a80beaee24?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Medical Document Digitisation"}
                </h3>
                <p>
                  {"Patients and caregivers managing reports across multiple hospitals, specialists or cities."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/follow-up-reminder-coordination/">
              <img src={"https://images.unsplash.com/photo-1584432810601-6c7f27d2362b?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Follow-up Reminder & Coordination"}
                </h3>
                <p>
                  {"Patients coordinating several appointment, test and report dates."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/prescription-refill-coordination/">
              <img src="/assets/slides/medicine-pharmacy.jpg" alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Prescription Refill Coordination"}
                </h3>
                <p>
                  {"Patients with a current valid prescription who need a repeat order coordinated."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/home-physiotherapy-booking/">
              <img src={"https://images.unsplash.com/photo-1765896387398-1e1ae8d2eb85?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Home Physiotherapy Booking"}
                </h3>
                <p>
                  {"Patients whose clinician has recommended home physiotherapy, including post-operative or mobility rehabilitation."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/outstation-patient-travel/">
              <img src="/assets/slides/hospital-corridor.jpg" alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Outstation Patient Travel Assistance"}
                </h3>
                <p>
                  {"Patients and relatives travelling to another city for planned consultation, procedure or follow-up."}
                </p>
              </div>
            </a>
            <a className="svc-card" href="/blood-bank-availability/">
              <img src={"https://images.unsplash.com/photo-1725870953863-4ad4db0acfc2?auto=format&fit=crop&q=70&w=900"} alt="" loading="lazy" width="900" height="600" />
              <div>
                <h3>
                  {"Blood Bank Availability Coordination"}
                </h3>
                <p>
                  {"Families directed by a hospital to contact authorised blood banks for a specified component."}
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>
              {"When can we help?"}
            </h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>
                {"Family lives in another city"}
              </h3>
              <p>
                {"Book help for a parent or relative, with their permission, and give a contact for updates and handover."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"One person, many counters"}
              </h3>
              <p>
                {"An associate can wait in a queue or collect reports while you stay with the patient."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Coming home after discharge"}
              </h3>
              <p>
                {"Plan the ride, home setup, meals and follow-up reminders before discharge day."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Elderly visiting alone"}
              </h3>
              <p>
                {"A companion helps them move between departments. Medical care stays with hospital staff."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white" id="get-app">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <h2>
              {"Get the Care Associate app"}
            </h2>
            <p>
              {"Book help, follow your booking and apply to work as a Care Associate from your Android phone. Scan the QR code or use the button."}
            </p>
            <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
              {"Download the app"}
            </a>
          </div>
          <img className="justify-self-center max-w-full h-auto rounded-xl border border-[#d9e5f1]" src="/assets/app-qr.png" alt="QR code for the Care Associate app on Google Play" width="220" height="220" />
        </div>
      </section>
      {" "}
      <section className="section compact" id="hospitals">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Service availability"}
            </span>
            <h2>
              {"Find a covered hospital"}
            </h2>
            <p>
              {"Pick your city to see hospitals currently covered by verified Care Associates."}
            </p>
          </div>
          <div className="hospital-finder" id="hospital-finder">
            <label htmlFor="hospitalCity">
              {"Your city"}
            </label>
            <div className="city-chips" role="group" aria-label="Popular cities">
              <button type="button" className="city-chip" data-city="Delhi">
                {"Delhi"}
              </button>
              <button type="button" className="city-chip" data-city="Gurugram">
                {"Gurugram"}
              </button>
              <button type="button" className="city-chip" data-city="Noida">
                {"Noida"}
              </button>
              <button type="button" className="city-chip" data-city="Faridabad">
                {"Faridabad"}
              </button>
              <button type="button" className="city-chip" data-city="Ghaziabad">
                {"Ghaziabad"}
              </button>
              <button type="button" className="city-chip" data-city="Varanasi">
                {"Varanasi"}
              </button>
            </div>
            <div className="hospital-search-row">
              <input id="hospitalCity" type="text" placeholder="Or type your city" autoComplete="address-level2" />
              <button className="btn" id="findHospitals" type="button">
                {"Find hospitals"}
              </button>
            </div>
            <p id="hospitalResults" aria-live="polite">
              {"Pick a city to check current coverage."}
            </p>
            <div className="hospital-request" id="hospital-request" hidden>
              <h3>
                {"Hospital not listed?"}
              </h3>
              <p>
                {"Tell us which hospital you need and we will check if we can cover it."}
              </p>
              <form id="hospitalRequestForm" className="callback-form">
                <label htmlFor="hrName">
                  {"Your name"}
                </label>
                <input id="hrName" name="name" required maxLength="80" autoComplete="name" />
                <label htmlFor="hrPhone">
                  {"Mobile number"}
                </label>
                <input id="hrPhone" name="phone" required inputmode="tel" pattern={"[+0-9 ()-]{8,20}"} autoComplete="tel" placeholder="+91" />
                <label htmlFor="hrCity">
                  {"City"}
                </label>
                <input id="hrCity" name="city" required minlength="2" maxLength="80" autoComplete="address-level2" />
                <label htmlFor="hrHospital">
                  {"Hospital name"}
                </label>
                <input id="hrHospital" name="hospital" required minlength="2" maxLength="160" />
                <div className="callback-honey" aria-hidden="true">
                  <label htmlFor="hrWebsite">
                    {"Leave this field empty"}
                  </label>
                  <input id="hrWebsite" name="website" tabIndex="-1" autoComplete="off" />
                </div>
                <button className="btn" type="submit">
                  {"Request this hospital"}
                </button>
                <p id="hospitalRequestStatus" className="callback-note" role="status" aria-live="polite" />
              </form>
            </div>
          </div>
        </div>
      </section>
      {" {{> after-book}} "}
      <section className="section white compact" id="before-you-book">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              {"Patient checklist"}
            </div>
            <h2>
              {"Keep these ready for your hospital visit."}
            </h2>
            <p className="muted">
              {"The hospital may ask for additional documents depending on the department and admission type."}
            </p>
          </div>
          <div className="prose">
            <h3>
              {"Documents and details"}
            </h3>
            <ul>
              <li>
                {"Patient photo ID (Aadhaar or another accepted government ID) and a contact number for a family member."}
              </li>
              <li>
                {"Doctor referral, appointment slip or admission advice, if issued."}
              </li>
              <li>
                {"Previous prescriptions, discharge summaries, test reports and scan records."}
              </li>
              <li>
                {"Current medicine list / original medicine packaging and known allergy information to share with the treating team."}
              </li>
              <li>
                {"Health insurance / TPA / Ayushman card, policy details and cashless authorization, if applicable."}
              </li>
              <li>
                {"Deposit or payment method as instructed by the hospital."}
              </li>
              <li>
                {"Permission and details for the person authorized to collect reports, medicines or records."}
              </li>
            </ul>
            <h3>
              {"Personal essentials"}
            </h3>
            <ul>
              <li>
                {"Basic toiletries, change of clothes and slippers if admission is planned."}
              </li>
              <li>
                {"Glasses, hearing aids, mobility aids and their cases if used."}
              </li>
              <li>
                {"Keep valuables and unnecessary cash at home, and follow the hospital’s own visitor and food rules."}
              </li>
            </ul>
          </div>
        </div>
      </section>
      {" "}
      <section className="section tint compact" id="pricing">
        <div className="wrap">
          <div className="section-head">
            <h2 id="calcTitle">
              {"Check your price"}
            </h2>
          </div>
          <div className="price-mini" id="price-calculator">
            {" "}
            <form id="priceCalc" className="calc-form" aria-labelledby="calcTitle" noValidate>
              {" "}
              <div className="calc-field">
                <label htmlFor="calcService">
                  {"Service"}
                </label>
                {" "}
                <select id="calcService" name="service">
                  {" "}
                  <option value="queue">
                    {"Queue assistance"}
                  </option>
                  {" "}
                  <option value="token">
                    {"Token booking (₹500 flat)"}
                  </option>
                  {" "}
                  <option value="report">
                    {"Reports collection"}
                  </option>
                  {" "}
                  <option value="accompany">
                    {"Patient companion"}
                  </option>
                  {" "}
                  <option value="appointment">
                    {"Doctor appointment assistance"}
                  </option>
                  {" "}
                  <option value="registration">
                    {"OPD registration"}
                  </option>
                  {" "}
                  <option value="diagnostics">
                    {"Lab & diagnostic coordination"}
                  </option>
                  {" "}
                  <option value="medicine">
                    {"Medicine pickup"}
                  </option>
                  {" "}
                  <option value="pharmacy">
                    {"Pharmacy & prescription collection"}
                  </option>
                  {" "}
                  <option value="admission">
                    {"Admission support"}
                  </option>
                  {" "}
                  <option value="insurance">
                    {"Insurance / Ayushman paperwork"}
                  </option>
                  {" "}
                  <option value="billing">
                    {"Billing & payment desk assistance"}
                  </option>
                  {" "}
                  <option value="records">
                    {"Medical records & file collection"}
                  </option>
                  {" "}
                  <option value="attendant">
                    {"Attendant & family coordination"}
                  </option>
                  {" "}
                  <option value="food">
                    {"Meal & essentials coordination"}
                  </option>
                  {" "}
                  <option value="transport">
                    {"Hospital transport coordination"}
                  </option>
                  {" "}
                  <option value="wheelchair">
                    {"Wheelchair / porter coordination"}
                  </option>
                  {" "}
                  <option value="discharge">
                    {"Discharge & follow-up coordination"}
                  </option>
                  {" "}
                  <option value="other">
                    {"Other hospital task"}
                  </option>
                  {" "}
                  <option value="bedside">
                    {"Bedside Non-Medical Attendant"}
                  </option>
                  {" "}
                  <option value="home-shift">
                    {"Hospital-to-Home Transfer Assistance"}
                  </option>
                  {" "}
                  <option value="home-setup">
                    {"Post-Hospital Home Preparation"}
                  </option>
                  {" "}
                  <option value="relief">
                    {"Family Attendant Relief Shift"}
                  </option>
                  {" "}
                  <option value="tiffin">
                    {"Patient Meal & Tiffin Subscription"}
                  </option>
                  {" "}
                  <option value="laundry">
                    {"Laundry & Essentials Pickup"}
                  </option>
                  {" "}
                  <option value="equipment">
                    {"Medical Equipment Rental Coordination"}
                  </option>
                  {" "}
                  <option value="home-diagnostics">
                    {"Home Diagnostic Booking"}
                  </option>
                  {" "}
                  <option value="elder-companion">
                    {"Elderly Daily Companion & Errands"}
                  </option>
                  {" "}
                  <option value="digitization">
                    {"Medical Document Digitisation"}
                  </option>
                  {" "}
                  <option value="followup">
                    {"Follow-up Reminder & Coordination"}
                  </option>
                  {" "}
                  <option value="refill">
                    {"Prescription Refill Coordination"}
                  </option>
                  {" "}
                  <option value="physio">
                    {"Home Physiotherapy Booking"}
                  </option>
                  {" "}
                  <option value="travel">
                    {"Outstation Patient Travel Assistance"}
                  </option>
                  {" "}
                  <option value="donor">
                    {"Blood Bank Availability Coordination"}
                  </option>
                  {" "}
                </select>
              </div>
              {" "}
              <div className="calc-field" id="calcModeWrap">
                <label htmlFor="calcMode">
                  {"Booking type"}
                </label>
                {" "}
                <select id="calcMode" name="mode">
                  <option value="hourly">
                    {"Hourly"}
                  </option>
                  <option value="token">
                    {"Token only (flat fee)"}
                  </option>
                </select>
              </div>
              {" "}
              <div className="calc-field" id="calcHoursWrap">
                <label htmlFor="calcHours">
                  {"Hours"}
                </label>
                {" "}
                <select id="calcHours" name="hours" />
              </div>
              {" "}
              <div className="calc-field calc-check">
                <label className="consent-row" htmlFor="calcPickup">
                  <input id="calcPickup" name="pickup" type="checkbox" />
                  <span>
                    {"Add pickup & drop"}
                    <small className="calc-hint">
                      {"Fixed ₹2,500 day / ₹3,500 night, regardless of duration."}
                    </small>
                  </span>
                </label>
              </div>
              {" "}
            </form>
            {" "}
            <div className="calc-result" role="status" aria-live="polite">
              {" "}
              <div className="calc-lines" id="calcLines" />
              {" "}
              <div className="calc-total">
                <span>
                  {"Total"}
                </span>
                <b id="calcTotal">
                  {"—"}
                </b>
              </div>
              {" "}
              <p className="calc-note">
                {"Token booking: ₹500 flat, no hourly charge. Queue assistance: ₹1,500 for the first 8-hour shift (10 AM–6 PM, 6 PM–2 AM or 2 AM–10 AM), then ₹250 per additional hour. Other services: ₹500 first hour + ₹250 per extra hour. Pickup & drop: ₹2,500 (10 AM–7 PM) or ₹3,500 (8 PM–10 AM), regardless of duration."}
              </p>
              {" "}
              <a className="btn" id="calcBook" href="/dashboard/?next=book">
                {"Book assistance "}
                <svg className="icon">
                  <use href="#i-arrow" />
                </svg>
              </a>
              {" "}
            </div>
            {" "}
          </div>
        </div>
      </section>
      {" "}
      <section className="section white compact" id="safety">
        <div className="wrap">
          {" "}
          <div className="section-head">
            <span className="eyebrow">
              {"Safety first"}
            </span>
            <h2>
              {"Safe and accountable"}
            </h2>
            <p>
              {"We want families to understand what the service does, what it does not do and how to use it responsibly."}
            </p>
          </div>
          {" "}
          <div className="grid3">
            <article className="tile">
              <h3>
                {"Non-medical only"}
              </h3>
              <p>
                {"Associates do not diagnose, prescribe, administer treatment or replace trained clinical staff."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Verified associates"}
              </h3>
              <p>
                {"Every Care Associate is verified using their Aadhaar card before work is enabled."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Safe payment"}
              </h3>
              <p>
                {"Pay only through the payment methods shown in the booking flow. Your booking is confirmed only after payment succeeds."}
              </p>
            </article>
          </div>
          {" "}
          <div className="prose" style={{"marginTop":"18px"}}>
            <h3>
              {"Keep patient information protected"}
            </h3>
            <ul>
              <li>
                {"Share only the information needed to complete the requested task."}
              </li>
              <li>
                {"Confirm the authorised recipient before handing over reports, medicines or documents."}
              </li>
              <li>
                {"Do not share account passwords or one-time codes with anyone."}
              </li>
              <li>
                {"Report suspicious requests or conduct through the support channel."}
              </li>
              <li>
                {"Follow hospital rules on patient consent, visitor access and photography."}
              </li>
            </ul>
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <ca-comment data-v={"CA:proof"} />
      {" "}
      <section className="section compact" id="home-faq">
        <div className="wrap faq">
          <div className="section-head">
            <span className="eyebrow">
              {"Quick answers"}
            </span>
            <h2>
              {"Before you book"}
            </h2>
          </div>
          <details>
            <summary>
              {"What does Care Associate do?"}
            </summary>
            <p>
              {"It helps arrange separate token booking, queue assistance, OPD registration, doctor appointment coordination, reports and diagnostic collection, pharmacy errands, admission, insurance / Ayushman paperwork, billing, records, patient accompaniment, attendant and family coordination, meals and essentials, wheelchair / porter coordination, discharge and transport."}
            </p>
          </details>
          <details>
            <summary>
              {"Does an associate provide medical treatment?"}
            </summary>
            <p>
              {"No. Associates do not diagnose, prescribe, administer treatment or replace doctors, nurses or hospital staff."}
            </p>
          </details>
          <details>
            <summary>
              {"How do I know if my hospital is covered?"}
            </summary>
            <p>
              {"Enter the hospital and city in the booking flow, or use the hospital finder on the home page. If your hospital is not listed, send a hospital request there and we will check if we can cover it. Matching depends on associate coverage and availability."}
            </p>
          </details>
          <details>
            <summary>
              {"How much does it cost?"}
            </summary>
            <p>
              {"Token booking is a separate flat ₹500 per booking, with no hourly charge. Queue assistance costs ₹1,500 for the first 8-hour shift: Morning 10:00–18:00, Evening 18:00–02:00 or Night 02:00–10:00. Every additional hour costs ₹250. Other listed non-medical services start at ₹500 for the first hour, then ₹250 per additional hour. Pickup & drop is a fixed ₹2,500 from 10:00–19:59 or ₹3,500 from 20:00–09:59, regardless of duration. The total is shown in the booking summary before you pay. Do not pay outside the official payment process."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I cancel a booking or get a refund?"}
            </summary>
            <p>
              {"If you have not paid, cancel it from My bookings. If you have paid, open the booking and choose Request cancellation & refund; our team will contact you. A queue token can be cancelled up to 1 hour before the booking time. For hourly bookings, unused full hours are refunded within 48 hours. See the "}
              <a href="/refund-cancellation.html">
                {"Refund & Cancellation Policy"}
              </a>
              {" for details."}
            </p>
          </details>
          <details>
            <summary>
              {"When can I reach support?"}
            </summary>
            <p>
              {"Support and ambulance arrangement are available 24x7 on +91 89220 96699."}
            </p>
          </details>
          <details>
            <summary>
              {"I did not receive my login code. What should I do?"}
            </summary>
            <p>
              {"Check the inbox and spam folder of the email you used to register. Never share the 6-digit code with anyone. If it still does not arrive, "}
              <a href="/contact/">
                {"contact us"}
              </a>
              {"."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I book for a family member?"}
            </summary>
            <p>
              {"You may request assistance for a family member, but ensure you have their permission and provide accurate contact and handover details."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I request an ambulance, and what if it is an emergency?"}
            </summary>
            <p>
              {"Call +91 89220 96699 to request ambulance arrangements and confirm vehicle availability. This is not a real-time dispatch service. For a life-threatening emergency, call 112 or go to the hospital emergency department without waiting for any confirmation from us."}
            </p>
          </details>
        </div>
      </section>
      {" "}
      <section className="section white compact" id="associates">
        <div className="wrap">
          {" "}
          <div className="section-head">
            <span className="eyebrow">
              {"For Care Associates"}
            </span>
            <h2>
              {"Make hospital visits easier for people in your city."}
            </h2>
            <p>
              {"Help patients and families with practical, non-medical tasks at hospitals. Choose your service area and the hospitals where you can provide support."}
            </p>
          </div>
          {" "}
          <div className="grid3">
            <article className="tile">
              <h3>
                {"Queue and counters"}
              </h3>
              <p>
                {"Help with tokens, queues and navigating hospital counters."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Reports and pharmacy"}
              </h3>
              <p>
                {"Collect and hand over reports or prescribed medicines as authorised."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Visit coordination"}
              </h3>
              <p>
                {"Keep the family contact updated and complete clear task handovers."}
              </p>
            </article>
          </div>
          {" "}
          <div className="split" style={{"marginTop":"22px"}}>
            <div>
              <div className="eyebrow">
                {"Registration steps"}
              </div>
              <h3>
                {"Set up your profile with the right details."}
              </h3>
            </div>
            <div className="prose">
              <ol>
                <li>
                  {"Register with your name, email, mobile number and city."}
                </li>
                <li>
                  {"Add the hospitals where you can provide services, including each hospital's city."}
                </li>
                <li>
                  {"Provide the requested payout details and documents through the secure registration flow."}
                </li>
                <li>
                  {"Wait for the platform's review and verification before accepting work."}
                </li>
              </ol>
              <p>
                {"Only list hospitals where you can genuinely attend and follow their visitor and service rules."}
              </p>
            </div>
          </div>
          {" "}
          <div className="notice">
            <svg className="icon">
              <use href="#i-alert" />
            </svg>
            <div>
              {"Respect patient privacy, follow hospital rules and never provide medical advice. Registration does not guarantee approval, a particular number of tasks or a fixed income. Work depends on customer demand, location, hospital coverage and platform review."}
            </div>
          </div>
          {" "}
          <div className="actions" style={{"marginTop":"18px"}}>
            <a className="btn" href="/dashboard/?auth=register">
              {"Register as an associate →"}
            </a>
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <section className="section compact" id="contact">
        <div className="wrap">
          <div className="cta">
            {" "}
            <div>
              <h2>
                {"Need help at a hospital?"}
              </h2>
              <p>
                {"Call us or send a WhatsApp message."}
              </p>
            </div>
            {" "}
            <div className="cta-actions">
              {" "}
              <a className="btn light" href="tel:+918922096699">
                <svg className="icon">
                  <use href="#i-phone" />
                </svg>
                {"Call"}
              </a>
              {" "}
              <a className="btn ghost" href="https://wa.me/918922096699?text=Hello%20Care%20Associate%2C%20I%20would%20like%20to%20request%20a%20call%20back.">
                <svg className="icon">
                  <use href="#i-whatsapp" />
                </svg>
                {"WhatsApp"}
              </a>
              {" "}
            </div>
            {" "}
          </div>
        </div>
      </section>
    </>
  );
}
