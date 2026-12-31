export default function PHeader() {
  return (
    <>
      <a className="skip" href="#main">{"Skip to main content"}</a>
      <div className="topbar">
        <div className="wrap">
          <span className="topbar-left">
            <svg className="icon"><use href="#i-shield" /></svg>
            {"Hospital assistance & ambulance service"}
          </span>
          <span className="topbar-right">
            <a className="topbar-ambulance" href="tel:+918922096699">
              <svg className="icon"><use href="#i-phone" /></svg>
              {"Ambulance service · +91 89220 96699"}
            </a>
          </span>
        </div>
      </div>
      <header className="sitehead">
        <div className="wrap navrow">
          <a className="logo logo--icon" href="/#top" aria-label="Care Associate home">
            <img className="logo-img" src="/logo-icon.png" alt="Care Associate" width="64" height="44" />
          </a>
          <nav className="topnav" aria-label="Main navigation">
            <a href="/">{"Home"}</a>
            <a href="/services/">{"Services"}</a>
            <a href="/hospital-network/">{"Patient Network"}</a>
            <a href="/how-it-works/">{"How it works"}</a>
            <a href="/safety/">{"Safety"}</a>
            <details className="nav-more">
              <summary>{"More"}</summary>
              <a href="/jobs/">{"Jobs"}</a>
              <a href="/refer-and-earn/">{"Refer & Earn"}</a>
              <a href="/faq/">{"FAQ"}</a>
              <a href="/contact/">{"Contact"}</a>
              <a href="/dashboard/?auth=login">{"Sign in"}</a>
              <a href="/dashboard/?auth=register&role=helper">{"Join as an associate"}</a>
            </details>
          </nav>
          <a className="navcta head-cta" href="/dashboard/?next=book">{"Book assistance"}</a>
          <details className="mobile-menu">
            <summary aria-label="Open navigation menu"><span aria-hidden="true">☰</span>{" Menu"}</summary>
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
              <a href="/dashboard/?auth=register&role=helper">{"Join as an associate"}</a>
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}
