export default function PEmergency() {
  return (
    <>
      <button className="ambulance-fab" type="button" data-open-emergency aria-haspopup="dialog">
        <svg className="icon">
          <use href="#i-alert" />
        </svg>
        {"Ambulance"}
      </button>
      {" "}
      <dialog id="emergency" className="emergency-dialog" aria-labelledby="emergency-title">
        {" "}
        <div className="ed-head">
          <h2 id="emergency-title">
            {"Ambulance / urgent help"}
          </h2>
          <button type="button" className="ed-close" data-close-emergency aria-label="Close">
            {"×"}
          </button>
        </div>
        {" "}
        <p className="ed-lead">
          {"Life-threatening emergency? Call "}
          <a href="tel:112">
            {"112"}
          </a>
          {" first. No account needed; our team usually calls back in 5–15 min."}
        </p>
        {" "}
        <a className="btn ambulance-call ed-call" href="tel:+918922096699">
          <svg className="icon">
            <use href="#i-phone" />
          </svg>
          {"Call +91 89220 96699"}
        </a>
        {" "}
        <p className="ed-or">
          {"or send a request"}
        </p>
        {" "}
        <form id="guest-emergency-form" className="callback-form guest-form">
          {" "}
          <div className="gf">
            <label htmlFor="ge-contactPhone">
              {"Your phone number"}
            </label>
            <input id="ge-contactPhone" name="contactPhone" required inputmode="tel" autoComplete="tel" placeholder="+91" />
          </div>
          {" "}
          <div className="gf">
            <label htmlFor="ge-pickupAddress">
              {"Pickup location"}
            </label>
            <input id="ge-pickupAddress" name="pickupAddress" required />
          </div>
          {" "}
          <details className="gf full ge-more">
            <summary>
              {"Add more details (optional)"}
            </summary>
            <div className="ge-more-grid">
              <div className="gf">
                <label htmlFor="ge-patientName">
                  {"Patient name"}
                </label>
                <input id="ge-patientName" name="patientName" autoComplete="name" />
              </div>
              <div className="gf">
                <label htmlFor="ge-city">
                  {"City"}
                </label>
                <input id="ge-city" name="city" autoComplete="address-level2" />
              </div>
              <div className="gf">
                <label htmlFor="ge-dropAddress">
                  {"Drop / hospital address"}
                </label>
                <input id="ge-dropAddress" name="dropAddress" />
              </div>
              <div className="gf">
                <label htmlFor="ge-hospital">
                  {"Hospital name"}
                </label>
                <input id="ge-hospital" name="hospital" />
              </div>
              <div className="gf full">
                <label htmlFor="ge-details">
                  {"Notes"}
                </label>
                <textarea id="ge-details" name="details" rows="2" />
              </div>
            </div>
          </details>
          {" "}
          <button type="submit" className="btn ambulance-call">
            {"Send ambulance request"}
          </button>
          {" "}
          <p id="guest-emergency-msg" className="ambulance-112" role="status" />
          {" "}
        </form>
        {" "}
      </dialog>
    </>
  );
}
