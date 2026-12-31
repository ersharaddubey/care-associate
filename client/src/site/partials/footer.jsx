export default function PFooter() {
  return (
    <>
      <footer className="sitefoot">
        <div className="wrap">
          {" "}
          <div className="ft-top">
            {" "}
            <nav className="ft-col" aria-label="Services">
              {" "}
              <b>
                {"Services"}
              </b>
              {" "}
              <a href="/jobs/">
                {"Jobs"}
              </a>
              {" "}
              <a href="/refer-and-earn/">
                {"Refer & Earn"}
              </a>
              {" "}
              <a href="https://play.google.com/store/apps/details?id=com.careassociate.app">
                {"Android app"}
              </a>
              {" "}
              <a href="/how-it-works/">
                {"How it works"}
              </a>
              {" "}
              <a href="/for-associates/">
                {"For Associates"}
              </a>
              {" "}
              <a href="/safety/">
                {"Safety"}
              </a>
              {" "}
              <a data-guest-only href="/dashboard/?auth=register">
                {"Create an account"}
              </a>
              {" "}
              <a data-user-only hidden href="/dashboard/">
                {"My dashboard"}
              </a>
              {" "}
              <a href="/about/" data-cms-key="8">
                {"About us"}
              </a>
              {" "}
            </nav>
            {" "}
            <nav className="ft-col" aria-label="Home care">
              <b>
                {"Home care"}
              </b>
              <a href="/bedside-attendant/">
                {"Bedside attendant"}
              </a>
              <a href="/hospital-to-home-transfer/">
                {"Hospital to home"}
              </a>
              <a href="/medical-equipment-rental/">
                {"Equipment rental"}
              </a>
              <a href="/home-diagnostic-booking/">
                {"Home diagnostics"}
              </a>
              <a href="/home-physiotherapy-booking/">
                {"Home physiotherapy"}
              </a>
              <a href="/elderly-companion-errands/">
                {"Elderly companion"}
              </a>
              <a href="/blood-bank-availability/">
                {"Blood bank help"}
              </a>
            </nav>
            {" "}
            <nav className="ft-col" aria-label="Help">
              {" "}
              <b>
                {"Help"}
              </b>
              {" "}
              <a href="/faq/">
                {"FAQ"}
              </a>
              {" "}
              <a href="/contact/">
                {"Contact us"}
              </a>
              {" "}
              <a href="/grievance/">
                {"Grievance & privacy"}
              </a>
              {" "}
              <a href="mailto:support@careassociate.in">
                {"Email support"}
              </a>
              {" "}
              <a href="/terms.html">
                {"Terms of Use"}
              </a>
              {" "}
              <a href="/privacy-policy.html">
                {"Privacy Policy"}
              </a>
              {" "}
              <a href="/refund-cancellation.html">
                {"Refund & Cancellation"}
              </a>
              {" "}
            </nav>
            {" "}
          </div>
          {" "}
          <div className="ft-strip" aria-label="Support contacts">
            {" "}
            <a href="tel:+918922096699">
              <svg className="icon">
                <use href="#i-phone" />
              </svg>
              <span>
                <small>
                  {"India support"}
                </small>
                <strong>
                  {"+91 89220 96699"}
                </strong>
              </span>
            </a>
            {" "}
            <a href="tel:+19179094940">
              <svg className="icon">
                <use href="#i-phone" />
              </svg>
              <span>
                <small>
                  {"USA / NRI support"}
                </small>
                <strong>
                  {"+1 917 909 4940"}
                </strong>
              </span>
            </a>
            {" "}
            <a href="https://wa.me/918922096699">
              <svg className="icon">
                <use href="#i-whatsapp" />
              </svg>
              <span>
                <small>
                  {"Message us"}
                </small>
                <strong>
                  {"WhatsApp"}
                </strong>
              </span>
            </a>
            {" "}
          </div>
          {" "}
          <div className="ft-col ft-office ft-office-row">
            {" "}
            <b data-cms-key="office">
              {"Office address"}
            </b>
            {" "}
            <ca-comment data-v={"CA:company"} />
            {" "}
          </div>
          {" "}
          <div className="ft-wordmark" aria-hidden="true">
            <svg viewBox="0 0 1000 150" focusable="false">
              <text x="500" y="118" textAnchor="middle" textLength="990" lengthAdjust="spacingAndGlyphs">
                {"Care Associate"}
              </text>
            </svg>
          </div>
          {" "}
        </div>
      </footer>
    </>
  );
}
