export default function PReferAndEarn() {
  return (
    <>
      <ca-comment data-v={"title: Refer and earn | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Earn ₹25 for every completed paid booking by someone you refer."} />
      {" "}
      <section className="hero home">
        <div className="wrap hero-solo">
          <h1>
            {"Refer and earn"}
          </h1>
          <p>
            {"Share your referral code. You get ₹25 each time a person you referred completes a paid booking."}
          </p>
          <div className="actions">
            <a className="btn btn-primary" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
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
              {"How it works"}
            </h2>
          </div>
          <div className="svc-grid grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-5">
            <article className="detail-panel">
              <h3>
                {"Get your code"}
              </h3>
              <p>
                {"Sign in and open Refer & Earn."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Share it"}
              </h3>
              <p>
                {"Your friend enters the code while registering."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Earn"}
              </h3>
              <p>
                {"₹25 is credited after each completed paid booking by them."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Use or withdraw"}
              </h3>
              <p>
                {"Use the balance on bookings, or withdraw to UPI once it reaches ₹1,000 or 30 days after it starts building up."}
              </p>
            </article>
          </div>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=referrals">
              {"Get my code"}
            </a>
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
            <a className="btn btn-primary" href="https://play.google.com/store/apps/details?id=com.careassociate.app" target="_blank" rel="noopener">
              {"Download the app"}
            </a>
          </div>
          <img className="justify-self-center max-w-full h-auto rounded-xl border border-[#d9e5f1]" src="/assets/app-qr.png" alt="QR code for the Care Associate app on Google Play" width="220" height="220" />
        </div>
      </section>
    </>
  );
}
