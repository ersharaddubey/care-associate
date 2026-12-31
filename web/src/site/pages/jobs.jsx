export default function PJobs() {
  return (
    <>
      <ca-comment data-v={"title: Care Associate jobs by city | Apply in the app"} />
      {" "}
      <ca-comment data-v={"description: Register as a Care Associate in 109 Indian cities. Download the app to apply."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <h1>
            {"Work as a Care Associate"}
          </h1>
          <p>
            {"Registration is open for 109 cities. These are city openings to register, not salaried jobs: work depends on bookings and verification, and income is not guaranteed."}
          </p>
          <div className="actions">
            <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
              {"Download the app"}
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <h2>
              {"How to apply"}
            </h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>
                {"1. Download the app"}
              </h3>
              <p>
                {"Get Care Associate from Google Play."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"2. Register as an associate"}
              </h3>
              <p>
                {"Add your city, hospitals you can cover, ID document and payout details."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"3. Wait for verification"}
              </h3>
              <p>
                {"You can accept work after your profile is approved."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white" id="roles">
        <div className="wrap">
          <div className="section-head">
            <h2>
              {"Roles you can register interest in"}
            </h2>
            <p>
              {"Openings depend on local demand. Hands-on patient care, patient transfer and biomedical waste work need proper training, and waste handling also needs authorisation. A linked role has a related service page."}
            </p>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>
                {"Hospital patient support"}
              </h3>
              <ul>
                <li>
                  <a href="/bedside-attendant/">
                    {"Patient Attendant"}
                  </a>
                </li>
                <li>
                  {"Ward Helper"}
                </li>
                <li>
                  <a href="/wheelchair-porter-coordination/">
                    {"Wheelchair and Patient Transfer Assistant"}
                  </a>
                </li>
                <li>
                  <a href="/patient-companion/">
                    {"Hospital Visit Companion"}
                  </a>
                </li>
                <li>
                  <a href="/meal-essentials-coordination/">
                    {"Patient Food and Essentials Coordinator"}
                  </a>
                </li>
              </ul>
            </article>
            <article className="detail-panel">
              <h3>
                {"Patient coordination"}
              </h3>
              <ul>
                <li>
                  <a href="/attendant-family-coordination/">
                    {"Patient Care Coordinator"}
                  </a>
                </li>
                <li>
                  <a href="/opd-registration/">
                    {"OPD Assistant"}
                  </a>
                </li>
                <li>
                  <a href="/doctor-appointment-assistance/">
                    {"Appointment Coordinator"}
                  </a>
                </li>
                <li>
                  <a href="/patient-companion/">
                    {"Patient Navigator"}
                  </a>
                </li>
                <li>
                  {"Hospital Helpdesk Associate"}
                </li>
              </ul>
            </article>
            <article className="detail-panel">
              <h3>
                {"Home care support"}
              </h3>
              <ul>
                <li>
                  <a href="/elderly-companion-errands/">
                    {"Elderly Caregiver"}
                  </a>
                </li>
                <li>
                  <a href="/patient-companion/">
                    {"Patient Companion"}
                  </a>
                </li>
                <li>
                  <a href="/family-attendant-relief/">
                    {"Home Care Attendant"}
                  </a>
                </li>
                <li>
                  <a href="/hospital-to-home-transfer/">
                    {"Post-Hospital Discharge Support"}
                  </a>
                </li>
                <li>
                  {"Bedridden Patient Daily Living Assistant"}
                </li>
              </ul>
            </article>
            <article className="detail-panel">
              <h3>
                {"Hospital administration support"}
              </h3>
              <ul>
                <li>
                  <a href="/medical-records-collection/">
                    {"Medical Records Assistant"}
                  </a>
                </li>
                <li>
                  <a href="/billing-assistance/">
                    {"Billing Desk Assistant"}
                  </a>
                </li>
                <li>
                  <a href="/insurance-paperwork/">
                    {"Insurance and TPA Support"}
                  </a>
                </li>
                <li>
                  <a href="/discharge-follow-up/">
                    {"Discharge Coordinator"}
                  </a>
                </li>
                <li>
                  <a href="/medical-document-digitisation/">
                    {"Medical Document Assistant"}
                  </a>
                </li>
              </ul>
            </article>
            <article className="detail-panel">
              <h3>
                {"Diagnostic and clinic support"}
              </h3>
              <ul>
                <li>
                  {"Lab Reception Assistant"}
                </li>
                <li>
                  <a href="/diagnostic-coordination/">
                    {"Diagnostic Appointment Coordinator"}
                  </a>
                </li>
                <li>
                  <a href="/opd-registration/">
                    {"Patient Registration Assistant"}
                  </a>
                </li>
                <li>
                  <a href="/reports-collection/">
                    {"Report Collection Coordinator"}
                  </a>
                </li>
                <li>
                  {"Clinic Front Desk Assistant"}
                </li>
              </ul>
            </article>
            <article className="detail-panel">
              <h3>
                {"Hospital facility support"}
              </h3>
              <ul>
                <li>
                  {"Hospital Housekeeping"}
                </li>
                <li>
                  {"Patient Room Cleaning Staff"}
                </li>
                <li>
                  {"Hospital Pantry Assistant"}
                </li>
                <li>
                  {"Hospital Utility Helper"}
                </li>
                <li>
                  {"Biomedical Waste Support Staff (trained and authorised only)"}
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <h2>
              {"Choose your city"}
            </h2>
          </div>
          <label htmlFor="jobq">
            {"Search city or state"}
          </label>
          {" "}
          <input id="jobq" type="search" />
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel job" data-q="new delhi delhi">
              <h3>
                {"Care Associate, New Delhi"}
              </h3>
              <p>
                {"Delhi. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="gurugram haryana">
              <h3>
                {"Care Associate, Gurugram"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="faridabad haryana">
              <h3>
                {"Care Associate, Faridabad"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="rewari haryana">
              <h3>
                {"Care Associate, Rewari"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="rohtak haryana">
              <h3>
                {"Care Associate, Rohtak"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="hisar haryana">
              <h3>
                {"Care Associate, Hisar"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="panipat haryana">
              <h3>
                {"Care Associate, Panipat"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="karnal haryana">
              <h3>
                {"Care Associate, Karnal"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="sonipat haryana">
              <h3>
                {"Care Associate, Sonipat"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ambala haryana">
              <h3>
                {"Care Associate, Ambala"}
              </h3>
              <p>
                {"Haryana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="noida uttar pradesh">
              <h3>
                {"Care Associate, Noida"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ghaziabad uttar pradesh">
              <h3>
                {"Care Associate, Ghaziabad"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="lucknow uttar pradesh">
              <h3>
                {"Care Associate, Lucknow"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kanpur uttar pradesh">
              <h3>
                {"Care Associate, Kanpur"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="varanasi uttar pradesh">
              <h3>
                {"Care Associate, Varanasi"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="prayagraj uttar pradesh">
              <h3>
                {"Care Associate, Prayagraj"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="agra uttar pradesh">
              <h3>
                {"Care Associate, Agra"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="meerut uttar pradesh">
              <h3>
                {"Care Associate, Meerut"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="gorakhpur uttar pradesh">
              <h3>
                {"Care Associate, Gorakhpur"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bareilly uttar pradesh">
              <h3>
                {"Care Associate, Bareilly"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="aligarh uttar pradesh">
              <h3>
                {"Care Associate, Aligarh"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="moradabad uttar pradesh">
              <h3>
                {"Care Associate, Moradabad"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jhansi uttar pradesh">
              <h3>
                {"Care Associate, Jhansi"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="mathura uttar pradesh">
              <h3>
                {"Care Associate, Mathura"}
              </h3>
              <p>
                {"Uttar Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="patna bihar">
              <h3>
                {"Care Associate, Patna"}
              </h3>
              <p>
                {"Bihar. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="gaya bihar">
              <h3>
                {"Care Associate, Gaya"}
              </h3>
              <p>
                {"Bihar. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="muzaffarpur bihar">
              <h3>
                {"Care Associate, Muzaffarpur"}
              </h3>
              <p>
                {"Bihar. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bhagalpur bihar">
              <h3>
                {"Care Associate, Bhagalpur"}
              </h3>
              <p>
                {"Bihar. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="darbhanga bihar">
              <h3>
                {"Care Associate, Darbhanga"}
              </h3>
              <p>
                {"Bihar. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jaipur rajasthan">
              <h3>
                {"Care Associate, Jaipur"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jodhpur rajasthan">
              <h3>
                {"Care Associate, Jodhpur"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="udaipur rajasthan">
              <h3>
                {"Care Associate, Udaipur"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kota rajasthan">
              <h3>
                {"Care Associate, Kota"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ajmer rajasthan">
              <h3>
                {"Care Associate, Ajmer"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bikaner rajasthan">
              <h3>
                {"Care Associate, Bikaner"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="alwar rajasthan">
              <h3>
                {"Care Associate, Alwar"}
              </h3>
              <p>
                {"Rajasthan. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ludhiana punjab">
              <h3>
                {"Care Associate, Ludhiana"}
              </h3>
              <p>
                {"Punjab. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="amritsar punjab">
              <h3>
                {"Care Associate, Amritsar"}
              </h3>
              <p>
                {"Punjab. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jalandhar punjab">
              <h3>
                {"Care Associate, Jalandhar"}
              </h3>
              <p>
                {"Punjab. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="patiala punjab">
              <h3>
                {"Care Associate, Patiala"}
              </h3>
              <p>
                {"Punjab. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bathinda punjab">
              <h3>
                {"Care Associate, Bathinda"}
              </h3>
              <p>
                {"Punjab. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="chandigarh chandigarh">
              <h3>
                {"Care Associate, Chandigarh"}
              </h3>
              <p>
                {"Chandigarh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="shimla himachal pradesh">
              <h3>
                {"Care Associate, Shimla"}
              </h3>
              <p>
                {"Himachal Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="dehradun uttarakhand">
              <h3>
                {"Care Associate, Dehradun"}
              </h3>
              <p>
                {"Uttarakhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="haridwar uttarakhand">
              <h3>
                {"Care Associate, Haridwar"}
              </h3>
              <p>
                {"Uttarakhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="haldwani uttarakhand">
              <h3>
                {"Care Associate, Haldwani"}
              </h3>
              <p>
                {"Uttarakhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="srinagar jammu and kashmir">
              <h3>
                {"Care Associate, Srinagar"}
              </h3>
              <p>
                {"Jammu and Kashmir. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jammu jammu and kashmir">
              <h3>
                {"Care Associate, Jammu"}
              </h3>
              <p>
                {"Jammu and Kashmir. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="indore madhya pradesh">
              <h3>
                {"Care Associate, Indore"}
              </h3>
              <p>
                {"Madhya Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bhopal madhya pradesh">
              <h3>
                {"Care Associate, Bhopal"}
              </h3>
              <p>
                {"Madhya Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="gwalior madhya pradesh">
              <h3>
                {"Care Associate, Gwalior"}
              </h3>
              <p>
                {"Madhya Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jabalpur madhya pradesh">
              <h3>
                {"Care Associate, Jabalpur"}
              </h3>
              <p>
                {"Madhya Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ujjain madhya pradesh">
              <h3>
                {"Care Associate, Ujjain"}
              </h3>
              <p>
                {"Madhya Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="raipur chhattisgarh">
              <h3>
                {"Care Associate, Raipur"}
              </h3>
              <p>
                {"Chhattisgarh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bilaspur chhattisgarh">
              <h3>
                {"Care Associate, Bilaspur"}
              </h3>
              <p>
                {"Chhattisgarh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ranchi jharkhand">
              <h3>
                {"Care Associate, Ranchi"}
              </h3>
              <p>
                {"Jharkhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jamshedpur jharkhand">
              <h3>
                {"Care Associate, Jamshedpur"}
              </h3>
              <p>
                {"Jharkhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="dhanbad jharkhand">
              <h3>
                {"Care Associate, Dhanbad"}
              </h3>
              <p>
                {"Jharkhand. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kolkata west bengal">
              <h3>
                {"Care Associate, Kolkata"}
              </h3>
              <p>
                {"West Bengal. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="siliguri west bengal">
              <h3>
                {"Care Associate, Siliguri"}
              </h3>
              <p>
                {"West Bengal. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="durgapur west bengal">
              <h3>
                {"Care Associate, Durgapur"}
              </h3>
              <p>
                {"West Bengal. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="asansol west bengal">
              <h3>
                {"Care Associate, Asansol"}
              </h3>
              <p>
                {"West Bengal. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bhubaneswar odisha">
              <h3>
                {"Care Associate, Bhubaneswar"}
              </h3>
              <p>
                {"Odisha. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="cuttack odisha">
              <h3>
                {"Care Associate, Cuttack"}
              </h3>
              <p>
                {"Odisha. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="rourkela odisha">
              <h3>
                {"Care Associate, Rourkela"}
              </h3>
              <p>
                {"Odisha. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="guwahati assam">
              <h3>
                {"Care Associate, Guwahati"}
              </h3>
              <p>
                {"Assam. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="dibrugarh assam">
              <h3>
                {"Care Associate, Dibrugarh"}
              </h3>
              <p>
                {"Assam. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="silchar assam">
              <h3>
                {"Care Associate, Silchar"}
              </h3>
              <p>
                {"Assam. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="shillong meghalaya">
              <h3>
                {"Care Associate, Shillong"}
              </h3>
              <p>
                {"Meghalaya. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="agartala tripura">
              <h3>
                {"Care Associate, Agartala"}
              </h3>
              <p>
                {"Tripura. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="imphal manipur">
              <h3>
                {"Care Associate, Imphal"}
              </h3>
              <p>
                {"Manipur. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="ahmedabad gujarat">
              <h3>
                {"Care Associate, Ahmedabad"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="surat gujarat">
              <h3>
                {"Care Associate, Surat"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="vadodara gujarat">
              <h3>
                {"Care Associate, Vadodara"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="rajkot gujarat">
              <h3>
                {"Care Associate, Rajkot"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bhavnagar gujarat">
              <h3>
                {"Care Associate, Bhavnagar"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="jamnagar gujarat">
              <h3>
                {"Care Associate, Jamnagar"}
              </h3>
              <p>
                {"Gujarat. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="mumbai maharashtra">
              <h3>
                {"Care Associate, Mumbai"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="pune maharashtra">
              <h3>
                {"Care Associate, Pune"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="nagpur maharashtra">
              <h3>
                {"Care Associate, Nagpur"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="nashik maharashtra">
              <h3>
                {"Care Associate, Nashik"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="thane maharashtra">
              <h3>
                {"Care Associate, Thane"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="aurangabad maharashtra">
              <h3>
                {"Care Associate, Aurangabad"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="solapur maharashtra">
              <h3>
                {"Care Associate, Solapur"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kolhapur maharashtra">
              <h3>
                {"Care Associate, Kolhapur"}
              </h3>
              <p>
                {"Maharashtra. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="panaji goa">
              <h3>
                {"Care Associate, Panaji"}
              </h3>
              <p>
                {"Goa. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="bengaluru karnataka">
              <h3>
                {"Care Associate, Bengaluru"}
              </h3>
              <p>
                {"Karnataka. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="mysuru karnataka">
              <h3>
                {"Care Associate, Mysuru"}
              </h3>
              <p>
                {"Karnataka. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="mangaluru karnataka">
              <h3>
                {"Care Associate, Mangaluru"}
              </h3>
              <p>
                {"Karnataka. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="hubballi karnataka">
              <h3>
                {"Care Associate, Hubballi"}
              </h3>
              <p>
                {"Karnataka. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="belagavi karnataka">
              <h3>
                {"Care Associate, Belagavi"}
              </h3>
              <p>
                {"Karnataka. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kochi kerala">
              <h3>
                {"Care Associate, Kochi"}
              </h3>
              <p>
                {"Kerala. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="thiruvananthapuram kerala">
              <h3>
                {"Care Associate, Thiruvananthapuram"}
              </h3>
              <p>
                {"Kerala. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="kozhikode kerala">
              <h3>
                {"Care Associate, Kozhikode"}
              </h3>
              <p>
                {"Kerala. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="thrissur kerala">
              <h3>
                {"Care Associate, Thrissur"}
              </h3>
              <p>
                {"Kerala. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="chennai tamil nadu">
              <h3>
                {"Care Associate, Chennai"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="coimbatore tamil nadu">
              <h3>
                {"Care Associate, Coimbatore"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="madurai tamil nadu">
              <h3>
                {"Care Associate, Madurai"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="tiruchirappalli tamil nadu">
              <h3>
                {"Care Associate, Tiruchirappalli"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="salem tamil nadu">
              <h3>
                {"Care Associate, Salem"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="vellore tamil nadu">
              <h3>
                {"Care Associate, Vellore"}
              </h3>
              <p>
                {"Tamil Nadu. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="hyderabad telangana">
              <h3>
                {"Care Associate, Hyderabad"}
              </h3>
              <p>
                {"Telangana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="warangal telangana">
              <h3>
                {"Care Associate, Warangal"}
              </h3>
              <p>
                {"Telangana. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="visakhapatnam andhra pradesh">
              <h3>
                {"Care Associate, Visakhapatnam"}
              </h3>
              <p>
                {"Andhra Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="vijayawada andhra pradesh">
              <h3>
                {"Care Associate, Vijayawada"}
              </h3>
              <p>
                {"Andhra Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="guntur andhra pradesh">
              <h3>
                {"Care Associate, Guntur"}
              </h3>
              <p>
                {"Andhra Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="tirupati andhra pradesh">
              <h3>
                {"Care Associate, Tirupati"}
              </h3>
              <p>
                {"Andhra Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="nellore andhra pradesh">
              <h3>
                {"Care Associate, Nellore"}
              </h3>
              <p>
                {"Andhra Pradesh. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
            </article>
            <article className="detail-panel job" data-q="puducherry puducherry">
              <h3>
                {"Care Associate, Puducherry"}
              </h3>
              <p>
                {"Puducherry. Part-time, task-based non-medical hospital help."}
              </p>
              <a className="btn" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
                {"Apply in app"}
              </a>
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
      <script dangerouslySetInnerHTML={{ __html: "document.getElementById(\"jobq\").addEventListener(\"input\",function(){var v=this.value.trim().toLowerCase();document.querySelectorAll(\".job\").forEach(function(e){e.hidden=e.dataset.q.indexOf(v)<0})})" }} />
    </>
  );
}
