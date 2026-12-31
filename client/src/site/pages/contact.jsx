export default function PContact() {
  return (
    <>
      <ca-comment data-v={"title: Contact &amp; Support | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Contact Care Associate for booking help, account access, associate registration and callback support."} />
      {" "}
      <section className="section white contact-hub compact">
        <div className="wrap">
          <div className="contact-intro">
            <span className="eyebrow">
              {"Care Associate support"}
            </span>
            <h1 className="page-h1">
              {"How can we help you today?"}
            </h1>
            <p>
              {"Request a callback or contact us directly. Never share your password, OTP or payment PIN."}
            </p>
          </div>
          {" "}
          <div className="contact-page-grid">
            <div className="callback-card" id="callback">
              <span className="eyebrow">
                {"WE CAN CALL YOU"}
              </span>
              <h2>
                {"Request a callback"}
              </h2>
              <p>
                {"Leave your contact details and our team will receive your request."}
              </p>
              {" "}
              <form id="callbackForm" className="callback-form">
                <label htmlFor="callbackName">
                  {"Full name"}
                </label>
                <input id="callbackName" name="name" required minlength="2" maxLength="80" autoComplete="name" placeholder="Enter your name" />
                <label htmlFor="callbackPhone">
                  {"Mobile number"}
                </label>
                <input id="callbackPhone" name="phone" required type="tel" inputmode="tel" minlength="10" maxLength="18" autoComplete="tel" placeholder="10-digit mobile number" />
                <label htmlFor="callbackCity">
                  {"City"}
                </label>
                <input id="callbackCity" name="city" required minlength="2" maxLength="80" autoComplete="address-level2" placeholder="Your city" />
                <label htmlFor="callbackReason">
                  {"How can we help?"}
                </label>
                <select id="callbackReason" name="reason" required>
                  <option value="">
                    {"Choose one"}
                  </option>
                  <option>
                    {"Book hospital assistance"}
                  </option>
                  <option>
                    {"Ambulance arrangement"}
                  </option>
                  <option>
                    {"Price or payment question"}
                  </option>
                  <option>
                    {"Cancel or refund a booking"}
                  </option>
                  <option>
                    {"Register as a Care Associate"}
                  </option>
                  <option>
                    {"Something else"}
                  </option>
                </select>
                <label htmlFor="callbackDetails">
                  {"Details (optional)"}
                </label>
                <textarea id="callbackDetails" name="details" rows="3" maxLength="300" placeholder="Anything we should know before we call" />
                <div className="callback-honey" aria-hidden="true">
                  <label htmlFor="callbackWebsite">
                    {"Leave this field empty"}
                  </label>
                  <input id="callbackWebsite" name="website" tabIndex="-1" autoComplete="off" />
                </div>
                <label className="consent-row">
                  <input type="checkbox" name="consent" required />
                  <span>
                    {"I agree that Care Associate may use these details to contact me about this request. See the "}
                    <a href="/privacy-policy.html">
                      {"Privacy Policy"}
                    </a>
                    {"."}
                  </span>
                </label>
                <button className="btn" type="submit">
                  {"Submit callback request"}
                </button>
                <p id="callbackStatus" className="callback-note" role="status" aria-live="polite" />
                <small className="callback-privacy">
                  {"Your details are used to respond to this enquiry."}
                </small>
              </form>
            </div>
            {" "}
            <div className="contact-options">
              {" "}
              <a className="contact-option" href="tel:+918922096699">
                <span className="ico">
                  <svg className="icon">
                    <use href="#i-phone" />
                  </svg>
                </span>
                <span>
                  <b>
                    {"Phone & ambulance service"}
                  </b>
                  <small>
                    {"India: bookings, registration and ambulance availability · 24x7"}
                  </small>
                  <strong>
                    {"+91 89220 96699"}
                  </strong>
                </span>
                <span className="contact-arrow">
                  {"→"}
                </span>
              </a>
              {" "}
              <a className="contact-option" href="https://wa.me/918922096699">
                <span className="ico blue">
                  <svg className="icon">
                    <use href="#i-whatsapp" />
                  </svg>
                </span>
                <span>
                  <b>
                    {"WhatsApp support"}
                  </b>
                  <small>
                    {"For quick, non-sensitive questions"}
                  </small>
                  <strong>
                    {"Message Care Associate"}
                  </strong>
                </span>
                <span className="contact-arrow">
                  {"→"}
                </span>
              </a>
              {" "}
              <a className="contact-option" href="tel:+19179094940">
                <span className="ico blue">
                  <svg className="icon">
                    <use href="#i-phone" />
                  </svg>
                </span>
                <span>
                  <b>
                    {"International support"}
                  </b>
                  <small>
                    {"For families calling from outside India"}
                  </small>
                  <strong>
                    {"+1 917 909 4940"}
                  </strong>
                </span>
                <span className="contact-arrow">
                  {"→"}
                </span>
              </a>
              {" "}
              <a className="contact-option" href="/dashboard/?auth=login">
                <span className="ico">
                  <svg className="icon">
                    <use href="#i-user" />
                  </svg>
                </span>
                <span>
                  <b>
                    {"Account & booking help"}
                  </b>
                  <small>
                    {"Sign in to review your bookings and raise a support ticket"}
                  </small>
                  <strong>
                    {"Open my dashboard"}
                  </strong>
                </span>
                <span className="contact-arrow">
                  {"→"}
                </span>
              </a>
              {" "}
              <div className="contact-response-note">
                <b>
                  {"Need help with an email verification code?"}
                </b>
                <p>
                  {"Check the inbox and spam folder for the email used during registration. Never share the 6-digit code with anyone."}
                </p>
                <a href="/dashboard/?auth=login">
                  {"Go to sign in / account access →"}
                </a>
              </div>
            </div>
          </div>
          {" "}
          <div className="contact-emergency">
            <span className="ico gold">
              <svg className="icon">
                <use href="#i-alert" />
              </svg>
            </span>
            <div>
              <b>
                {"Medical emergency?"}
              </b>
              <p>
                {"Care Associate is not an emergency response service. Call "}
                <strong>
                  {"112"}
                </strong>
                {" in India or contact the hospital emergency department immediately."}
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
