export default function PForAssociates() {
  return (
    <>
      <ca-comment data-v={"title: Become a Care Associate | Join the Network"} />
      {" "}
      <ca-comment data-v={"description: Learn about Care Associate work, registration, hospital coverage and how to apply as a non-medical hospital support associate."} />
      {" "}
      <section className="hero">
        <div className="wrap hero-grid">
          <div>
            <div className="eyebrow">
              {"For Care Associates"}
            </div>
            <h1>
              {"Make hospital visits easier for people in your city."}
            </h1>
            <p>
              {"Help patients and families with practical, non-medical tasks at hospitals. Choose your service area and the hospitals where you can provide support."}
            </p>
            <div className="actions">
              <a className="btn" href="/dashboard/?auth=register">
                {"Register as an associate"}
              </a>
              <a className="btn secondary" href="/contact/">
                {"Ask a question"}
              </a>
            </div>
          </div>
          <div className="hero-art">
            <svg className="icon">
              <use href="#i-heart" />
            </svg>
            <span className="art-note">
              {"Local support. Human care."}
            </span>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="intro">
            <div className="eyebrow">
              {"What the role involves"}
            </div>
            <h2>
              {"Be the reliable person who helps with the practical details."}
            </h2>
            <p>
              {"Associates may receive requests for supported non-clinical services based on their registered city, hospital coverage and availability."}
            </p>
          </div>
          <div className="grid3">
            <article className="tile">
              <h3>
                {"Queue and counters"}
              </h3>
              <p>
                {"Help with tokens, queues and navigating hospital counters."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Reports and pharmacy"}
              </h3>
              <p>
                {"Collect and hand over reports or prescribed medicines as authorised."}
              </p>
            </article>
            <article className="tile">
              <h3>
                {"Visit coordination"}
              </h3>
              <p>
                {"Keep the family contact updated and complete clear task handovers."}
              </p>
            </article>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap split">
          <div>
            <div className="eyebrow">
              {"Registration steps"}
            </div>
            <h2>
              {"Set up your profile with the right details."}
            </h2>
          </div>
          <div className="prose">
            <ol>
              <li>
                {"Register with your name, email, mobile number and city."}
              </li>
              <li>
                {"Add the hospitals where you can provide services, including each hospital's city."}
              </li>
              <li>
                {"Provide the requested payout details and documents through the secure registration flow."}
              </li>
              <li>
                {"Wait for the platform's review and any required verification before accepting work."}
              </li>
            </ol>
            <p>
              {"Only list hospitals where you can genuinely attend and follow their visitor and service rules."}
            </p>
          </div>
        </div>
      </section>
      <section className="section white">
        <div className="wrap">
          <div className="intro">
            <h2>
              {"Professional conduct matters."}
            </h2>
            <p>
              {"Respect patient privacy, follow hospital rules, never provide medical advice and never request or accept unauthorised access to patient records."}
            </p>
          </div>
          <div className="noticeNone">
            <svg className="icon">
              <use href="#i-alert" />
            </svg>
            <div>
              {"Registration does not guarantee approval, a particular number of tasks or a fixed income. Work availability depends on customer demand, location, hospital coverage and platform review."}
            </div>
          </div>
        </div>
      </section>
      <section className="band">
        <div className="wrap bandrow">
          <div>
            <h2>
              {"Interested in joining?"}
            </h2>
            <p>
              {"Create your account and enter the hospitals and cities you cover."}
            </p>
          </div>
          <a className="btn" href="/dashboard/?auth=register">
            {"Start registration →"}
          </a>
        </div>
      </section>
    </>
  );
}
