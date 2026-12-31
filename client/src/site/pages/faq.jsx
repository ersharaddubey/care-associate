export default function PFaq() {
  return (
    <>
      <ca-comment data-v={"title: Frequently Asked Questions | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Answers about Care Associate services, booking, payment, hospitals, associate registration and emergency support."} />
      {" "}
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">
            {"Help centre"}
          </div>
          <h1>
            {"Answers before you book."}
          </h1>
          <p className="muted">
            {"A few things patients, families and associates commonly want to know."}
          </p>
        </div>
      </section>
      <section className="section white">
        <div className="wrap faq">
          <h2>
            {"For patients and families"}
          </h2>
          <details open>
            <summary>
              {"What does Care Associate do?"}
            </summary>
            <p>
              {"It helps arrange separate token booking, queue assistance, OPD registration, doctor appointment coordination, reports and diagnostic collection, pharmacy errands, admission, insurance / Ayushman paperwork, billing desk support, medical records, patient accompaniment, attendant and family coordination, permitted meals and essentials, wheelchair / porter coordination, discharge and follow-up, and pre-arranged transport."}
            </p>
          </details>
          <details>
            <summary>
              {"Does an associate provide medical treatment?"}
            </summary>
            <p>
              {"No. Associates do not diagnose, prescribe, administer treatment or replace doctors, nurses or hospital staff."}
            </p>
          </details>
          <details>
            <summary>
              {"How do I know if my hospital is covered?"}
            </summary>
            <p>
              {"Enter the hospital and city in the booking flow, or use the hospital finder on the home page. If your hospital is not listed, send a hospital request there and we will check if we can cover it. Matching depends on associate coverage and availability."}
            </p>
          </details>
          <details>
            <summary>
              {"How much does it cost?"}
            </summary>
            <p>
              {"Token booking is a separate flat ₹500 per booking, with no hourly charge. Queue assistance costs ₹1,500 for the first 8-hour shift: Morning 10:00–18:00, Evening 18:00–02:00 or Night 02:00–10:00. Each additional hour costs ₹250. Other listed non-medical services start at ₹500 for the first hour, then ₹250 per additional hour. Pickup & drop is a fixed ₹2,500 from 10:00–19:59 or ₹3,500 from 20:00–09:59, regardless of duration. The total is shown in the booking summary before you pay. Do not pay outside the official payment process."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I cancel a booking or get a refund?"}
            </summary>
            <p>
              {"If you have not paid, cancel it from My bookings. If you have paid, open the booking and choose Request cancellation & refund; our team will contact you. A queue token can be cancelled up to 1 hour before the booking time. For hourly bookings, unused full hours are refunded within 48 hours. See the "}
              <a href="/refund-cancellation.html">
                {"Refund & Cancellation Policy"}
              </a>
              {" for details."}
            </p>
          </details>
          <details>
            <summary>
              {"When can I reach support?"}
            </summary>
            <p>
              {"Support and ambulance arrangement are available 24x7 on +91 89220 96699."}
            </p>
          </details>
          <details>
            <summary>
              {"I did not receive my login code. What should I do?"}
            </summary>
            <p>
              {"Check the inbox and spam folder of the email you used to register. Never share the 6-digit code with anyone. If it still does not arrive, "}
              <a href="/contact/">
                {"contact us"}
              </a>
              {"."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I book for a family member?"}
            </summary>
            <p>
              {"You may request assistance for a family member, but ensure you have their permission and provide accurate contact and handover details."}
            </p>
          </details>
          <details>
            <summary>
              {"Can I request an ambulance, and what if it is an emergency?"}
            </summary>
            <p>
              {"Call +91 89220 96699 to request ambulance arrangements and confirm vehicle availability. This is not a real-time dispatch service. For a life-threatening emergency, call 112 or go to the hospital emergency department without waiting for any confirmation from us."}
            </p>
          </details>
          <h2>
            {"For Care Associates"}
          </h2>
          <details>
            <summary>
              {"Can I choose the hospitals I cover?"}
            </summary>
            <p>
              {"During registration, provide the hospital names and cities where you can genuinely provide support. Approval and availability are subject to review."}
            </p>
          </details>
          <details>
            <summary>
              {"Does registration guarantee work?"}
            </summary>
            <p>
              {"No. Requests depend on demand, location, hospital coverage, availability and platform approval."}
            </p>
          </details>
          <details>
            <summary>
              {"What tasks can I accept?"}
            </summary>
            <p>
              {"Only tasks within the platform's supported non-clinical scope and consistent with hospital rules."}
            </p>
          </details>
        </div>
      </section>
      <section className="band">
        <div className="wrap bandrow">
          <div>
            <h2>
              {"Still need help?"}
            </h2>
          </div>
          <a className="btn" href="/contact/">
            {"Contact us →"}
          </a>
        </div>
      </section>
    </>
  );
}
