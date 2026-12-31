export default function PHowItWorks() {
  return (
    <>
      <ca-comment data-v={"title: How Care Associate Works | Booking Process"} />
      {" "}
      <ca-comment data-v={"description: Learn how to request non-medical hospital assistance, get matched with an associate, follow updates and complete payment."} />
      {" "}
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">
            {"A clear process"}
          </div>
          <h1>
            {"Book, pay, track. That is all."}
          </h1>
          <p className="muted">
            {"Simple, non-medical help for a hospital visit."}
          </p>
          <div className="actions">
            <a className="btn" href="/dashboard/?next=book">
              {"Start a request"}
            </a>
          </div>
        </div>
      </section>
      {"{{> after-book}}"}
      <section className="section white">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              {"Before you book"}
            </div>
            <h2>
              {"Keep these ready."}
            </h2>
          </div>
          <div className="prose">
            <ul>
              <li>
                {"Hospital name and department or counter."}
              </li>
              <li>
                {"A phone number we can reach."}
              </li>
              <li>
                {"Who is allowed to receive reports or medicines."}
              </li>
              <li>
                {"Ambulance request? Call +91 89220 96699 to confirm availability. For an immediate life-threatening emergency, call 112."}
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap bandrow">
          <div>
            <h2>
              {"Ready to arrange support?"}
            </h2>
            <p>
              {"Start your request now. You will verify your email just before payment."}
            </p>
          </div>
          <a className="btn" href="/dashboard/?next=book">
            {"Continue to booking →"}
          </a>
        </div>
      </section>
    </>
  );
}
