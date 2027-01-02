import config from '../../../site.config.json';
import { tagCmsContent } from '../../../lib/native-main';

export default function PFooter() {
  const body = tagCmsContent(
    <div className="wrap">
      <div className="ft-top">
        <nav className="ft-col" aria-label="Services"><b>Services</b><a href="/services/">All services</a><a href="/how-it-works/">How it works</a><a href="/jobs/">Jobs</a><a href="/for-associates/">For Associates</a><a href="/refer-and-earn/">Refer &amp; Earn</a><a href="/safety/">Safety</a><a href="/about/" data-cms-key="8">About us</a><a href="https://play.google.com/store/apps/details?id=com.careassociate.app" rel="noopener noreferrer">Android app</a><a data-guest-only href="/dashboard/?auth=register">Create an account</a><a data-user-only hidden href="/dashboard/">My dashboard</a></nav>
        <nav className="ft-col" aria-label="Home care"><b>Home care</b><a href="/bedside-attendant/">Bedside attendant</a><a href="/hospital-to-home-transfer/">Hospital to home</a><a href="/medical-equipment-rental/">Equipment rental</a><a href="/home-diagnostic-booking/">Home diagnostics</a><a href="/home-physiotherapy-booking/">Home physiotherapy</a><a href="/elderly-companion-errands/">Elderly companion</a><a href="/blood-bank-availability/">Blood bank help</a></nav>
        <nav className="ft-col" aria-label="Help"><b>Help &amp; legal</b><a href="/contact/">Contact</a><a href="/faq/">FAQ</a><a href="/grievance/">Grievance</a><a href="mailto:support@careassociate.in">Email support</a><a href="/terms.html">Terms of Use</a><a href="/privacy-policy.html">Privacy Policy</a><a href="/refund-cancellation.html">Refund &amp; Cancellation</a></nav>
      </div>
      <div className="ft-strip" aria-label="Support contacts">
        <a href="tel:+918922096699"><svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg><span><small>India support</small><strong>+91 89220 96699</strong></span></a>
        <a href="tel:+19179094940"><svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg><span><small>USA / NRI support</small><strong>+1 917 909 4940</strong></span></a>
        <a href="https://wa.me/918922096699" rel="noopener noreferrer"><svg className="icon" aria-hidden="true"><use href="#i-whatsapp" /></svg><span><small>Message us</small><strong>WhatsApp</strong></span></a>
      </div>
      <div className="ft-office ft-office-row footer-company" aria-label="Company details">
        <div className="ft-box"><b data-cms-key="office">Office address</b>
          {(config.company?.addresses || []).map((address) => { const line = [address.line1,address.line2,address.city,address.state,address.pincode,address.country].filter(Boolean).join(', '); return line ? <p key={address.label || line}><b>{address.label || 'Office'}</b>{line}</p> : null; })}
        </div>
        {config.company?.merchantLegalName && <div className="ft-box"><p><b>Legal name</b>{config.company.merchantLegalName}</p></div>}
        <div className="ft-box"><p><b>Operated by</b>{[config.company?.legalName, ...(config.company?.registrations || []).filter((r) => r.value !== config.company?.legalName).map((r) => `${r.label}: ${r.value}`)].filter(Boolean).join(' · ') || config.brandName}<span className="ft-copy">© <span data-year /> {config.brandName}. All rights reserved.</span></p></div>
      </div>
    </div>, 'global.ftr');
  return (
    <footer className="sitefoot" role="contentinfo">
      <div className="ft-lead">
        <div className="ft-cta">
          <div>
            <h2>Hospital day ahead? We can help.</h2>
            <p>Queues, reports, medicine pickup and paperwork, with updates for the family.</p>
          </div>
          <div className="ft-cta-actions">
            <a className="ft-btn ft-btn-solid" href="/dashboard/?next=book">Book assistance</a>
            <a className="ft-btn" href="tel:+918922096699">Call us</a>
          </div>
        </div>
        <div className="ft-brand">
          <img src="/logo-icon.png" alt="" width="58" height="44" />
          <span><strong>Care Associate</strong><small>Non-medical hospital &amp; home assistance</small></span>
        </div>
      </div>
      {body}
      <nav className="wrap ft-account" aria-label="My account"><b>My account</b><a href="/dashboard/emergency">Emergency</a><a href="/dashboard/bookings">My bookings</a><a href="/dashboard/visit">Visit tracking</a><a href="/dashboard/notifications">Alerts</a><a href="/dashboard/family">Family</a><a href="/dashboard/documents">Documents</a><a href="/dashboard/safety">Report a safety issue</a><a href="/dashboard/support">Support tickets</a><a href="/dashboard/profile">Profile</a></nav>
    </footer>
  );
}
