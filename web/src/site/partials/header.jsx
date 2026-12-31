import { tagCmsContent } from '../../../lib/native-main';

export default function PHeader() {
  return <>{tagCmsContent(
    <>
      <a className="skip" href="#main">{"Skip to main content"}</a>
      <div className="topbar"><div className="wrap">
        <span className="topbar-left"><svg className="icon" aria-hidden="true"><use href="#i-shield" /></svg>{"Non-medical hospital assistance"}</span>
        <span className="topbar-right"><a className="topbar-ambulance" href="tel:+918922096699"><svg className="icon" aria-hidden="true"><use href="#i-phone" /></svg>{"Call support · +91 89220 96699"}</a></span>
      </div></div>
      <header className="sitehead sitehead--redesigned">
        <div className="wrap navrow">
          <a className="logo logo--icon" href="/" aria-label="Care Associate home">
            <img className="logo-img" src="/logo-icon.png" alt="Care Associate" width="64" height="44" />
          </a>
          <nav className="topnav" aria-label="Main navigation">
            <a href="/">{"Home"}</a>
            <a href="/services/">{"Services"}</a>
            <a href="/hospital-network/">{"Patient Network"}</a>
            <a href="/how-it-works/">{"How it works"}</a>
            <a href="/safety/">{"Safety"}</a>
            <a href="/jobs/">{"Jobs"}</a>
            <a href="/refer-and-earn/">{"Refer & Earn"}</a>
            <a href="/faq/">{"FAQ"}</a>
            <a href="/contact/">{"Contact"}</a>
            <a className="nav-signin" href="/dashboard/?auth=login">{"Sign in"}</a>
          </nav>
          <details className="mobile-menu">
            <summary aria-label="Open main navigation">
              <span className="mobile-menu-icon" aria-hidden="true">☰</span>
              <span>Menu</span>
            </summary>
            <nav aria-label="Mobile navigation">
              <a href="/">{"Home"}</a>
              <a href="/services/">{"Services"}</a>
              <a href="/hospital-network/">{"Patient Network"}</a>
              <a href="/how-it-works/">{"How it works"}</a>
              <a href="/safety/">{"Safety"}</a>
              <a href="/jobs/">{"Jobs"}</a>
              <a href="/refer-and-earn/">{"Refer & Earn"}</a>
              <a href="/faq/">{"FAQ"}</a>
              <a href="/contact/">{"Contact"}</a>
              <a href="/dashboard/?auth=login">{"Sign in"}</a>
            </nav>
          </details>
          <a className="navcta head-cta" href="/dashboard/?next=book">{"Book assistance"}<span aria-hidden="true">↗</span></a>
        </div>
      </header>
    </>, 'global.head')}
  </>;
}
