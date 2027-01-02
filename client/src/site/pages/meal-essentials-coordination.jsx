export default function PMealEssentialsCoordination() {
  return (
    <>
      <ca-comment data-v={"title: Hospital Meal & Essentials Coordination | Care Associate"} />
      <ca-comment data-v={"description: For patients and attendants who need permitted meals, water or personal essentials. Learn what's included, the benefits and how to request help."} />

      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">Hospital assistance</span>
            <h1>Hospital Meal &amp; Essentials Coordination</h1>
            <p>
              For patients and attendants who need permitted meals, water or personal essentials during a hospital stay.
            </p>
            <div className="actions">
              <a className="btn btn-primary" href="/dashboard/?next=book&service=food">
                Request this service
              </a>
              <a className="btn btn-primary" href="/contact/">
                Ask our team
              </a>
            </div>
            <p className="hero-assurance">
              We confirm hospital rules for outside food, availability and charges before booking.
            </p>
          </div>
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=900"
            alt="Simple permitted meal and essentials arranged for a hospital patient or attendant"
            width="900"
            height="675"
            loading="eager"
          />
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Who needs this?</span>
            <h2>Is this service right for your situation?</h2>
            <p>
              Patients and attendants who need help ordering permitted meals or fetching basic personal essentials under hospital rules.
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>What you can expect</h3>
              <p>
                Coordination of approved meal orders and essentials, with dietary notes relayed only as written by the family or hospital.
              </p>
            </article>
            <article className="detail-panel">
              <h3>Why families use it</h3>
              <p>
                Reduces the number of trips outside the ward for simple food and essentials needs.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Included support</span>
            <h2>What we arrange</h2>
            <p>
              Outside food is only arranged where the hospital permits it.
            </p>
          </div>
          <ul className="service-detail-list">
            <li>Check hospital rules for outside food</li>
            <li>Coordinate approved meal orders and essentials</li>
            <li>Relay written dietary instructions to the provider</li>
            <li>Confirm delivery and bill</li>
          </ul>
        </div>
      </section>

      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Simple booking process</span>
            <h2>How it works</h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">01</span>
              <h3>Tell us what you need</h3>
              <p>Share hospital, ward rules and the meal or essentials list.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">02</span>
              <h3>Confirm scope &amp; charges</h3>
              <p>We check hospital permissions, availability and charges. You approve before proceeding.</p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">03</span>
              <h3>Receive the agreed support</h3>
              <p>We coordinate the order or pickup and confirm delivery with the authorised contact.</p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">Important to know</span>
            <h2>What this service does not include</h2>
            <p>
              Associates do not provide clinical diet advice or override hospital restrictions on outside food.
            </p>
          </div>
          <article className="detail-panel">
            <h3>Common question</h3>
            <p>
              Can you bring any food the patient asks for? Only items the hospital allows; restricted or clinical diets stay under hospital guidance.
            </p>
          </article>
          <div className="actions">
            <a className="btn btn-primary" href="/dashboard/?next=book&service=food">
              Request Meal &amp; Essentials Coordination
            </a>
            <a className="btn btn-primary" href="/services/">
              Compare all services
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
