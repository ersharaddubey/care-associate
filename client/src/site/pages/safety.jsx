export default function PSafety() {
  return (
    <>
      <ca-comment data-v={"title: Safety & Privacy | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Read about Care Associate's non-medical service boundaries, associate review, privacy, payments and emergency guidance."} />
      {" "}
      <section className="hero">
        <div className="wrap">
          <div className="eyebrow">
            {"Safety first"}
          </div>
          <h1>
            {"Trust is built through clear boundaries and accountable support."}
          </h1>
          <p className="muted">
            {"We want families to understand what the service does, what it does not do and how to use it responsibly."}
          </p>
        </div>
      </section>
      <section className="section white">
        <div className="wrap grid3">
          <article className="tile">
            <h3>
              {"Non-medical only"}
            </h3>
            <p>
              {"Associates do not diagnose, prescribe, administer treatment or replace trained clinical staff."}
            </p>
          </article>
          <article className="tile">
            <h3>
              {"Associate review"}
            </h3>
            <p>
              {"Every Care Associate is verified using their Aadhaar card before work is enabled."}
            </p>
          </article>
          <article className="tile">
            <h3>
              {"Payment verification"}
            </h3>
            <p>
              {"Use only the payment methods shown in the booking flow. Payment status is checked by the platform server."}
            </p>
          </article>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              {"For families"}
            </div>
            <h2>
              {"Keep patient information protected."}
            </h2>
          </div>
          <div className="prose">
            <ul>
              <li>
                {"Share only the information needed to complete the requested task."}
              </li>
              <li>
                {"Confirm the authorised recipient before handing over reports, medicines or documents."}
              </li>
              <li>
                {"Do not share account passwords or one-time codes with anyone."}
              </li>
              <li>
                {"Report suspicious requests or conduct through the support channel."}
              </li>
              <li>
                {"Follow hospital rules on patient consent, visitor access and photography."}
              </li>
            </ul>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              {"Privacy and emergencies"}
            </div>
            <h2>
              {"Know when to use emergency services."}
            </h2>
          </div>
          <div className="prose">
            <p>
              {"Care Associate helps arrange ambulance service. Call +91 89220 96699 to request a vehicle and confirm availability. This is not a real-time dispatch service. If someone has severe symptoms, is in immediate danger or needs urgent medical attention, contact the hospital emergency department or call 112 in India."}
            </p>
            <p>
              {"Personal and health information should be shared only with authorised people involved in care. Review the Privacy Policy for data use, retention, correction and deletion requests."}
            </p>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap bandrow">
          <div>
            <h2>
              {"Have a safety or privacy concern?"}
            </h2>
            <p>
              {"Contact the support team with the booking reference and a clear description of the concern."}
            </p>
          </div>
          <a className="btn" href="/contact/">
            {"Contact support →"}
          </a>
        </div>
      </section>
    </>
  );
}
