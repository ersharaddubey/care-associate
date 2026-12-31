export default function PGrievance() {
  return (
    <>
      <ca-comment data-v={"title: Grievance & Privacy Requests | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: How to raise a complaint, grievance or privacy request with Care Associate and what to include."} />
      {" "}
      <section className="hero legal-hero">
        <div className="wrap">
          <div className="eyebrow">
            {"We want to put things right"}
          </div>
          <h1>
            {"Grievance & privacy requests"}
          </h1>
          <p className="muted">
            {"Not happy with a booking, a payment, an associate or how your data is handled? Tell us and we will look into it."}
          </p>
        </div>
      </section>
      {" "}
      <section className="section legal-section">
        <div className="wrap legal-layout">
          <aside className="legal-aside">
            <strong>
              {"Contact us"}
            </strong>
            <p>
              {"Never share OTPs, passwords, card details or UPI PINs."}
            </p>
            <a href="mailto:support@careassociate.in">
              {"support@careassociate.in"}
            </a>
            <a href="tel:+918922096699">
              {"Call +91 89220 96699"}
            </a>
            <a href="https://wa.me/918922096699">
              {"WhatsApp"}
            </a>
          </aside>
          <article className="legal-content">
            {" "}
            <h2>
              {"How to raise a grievance"}
            </h2>
            <p>
              {"Email "}
              <a href="mailto:support@careassociate.in">
                {"support@careassociate.in"}
              </a>
              {" with the subject line \"Grievance\". If you have an account, you can also open Support in your dashboard and create a ticket."}
            </p>
            {" "}
            <h2>
              {"What to include"}
            </h2>
            <ul>
              <li>
                {"Your name and the mobile number or email used on the booking."}
              </li>
              <li>
                {"The booking reference, hospital and date, if the complaint is about a booking."}
              </li>
              <li>
                {"What happened and what outcome you expect."}
              </li>
            </ul>
            {" "}
            <h2>
              {"Privacy requests"}
            </h2>
            <p>
              {"To access, correct or erase your personal data, or to withdraw consent, write to the same address and mention \"Privacy request\". See the "}
              <a href="/privacy-policy.html">
                {"Privacy Policy"}
              </a>
              {" for how data is used and kept. To delete your account, use the same address."}
            </p>
            {" "}
            <h2>
              {"What happens next"}
            </h2>
            <p>
              {"We will reply to your complaint within 48 hours at the contact details you share. Complaints about payments or refunds are handled together with the "}
              <a href="/refund-cancellation.html">
                {"Refund & Cancellation Policy"}
              </a>
              {"."}
            </p>
            {" "}
            <p>
              {"For medical or other emergencies, please read the "}
              <a href="/safety/">
                {"Safety page"}
              </a>
              {"; this channel is not monitored for emergencies."}
            </p>
            {" "}
          </article>
        </div>
      </section>
    </>
  );
}
