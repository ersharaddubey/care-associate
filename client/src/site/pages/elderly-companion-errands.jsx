export default function PElderlyCompanionErrands() {
  return (
    <>
      <ca-comment data-v={"title: Elderly Daily Companion &amp; Errands | Care Associate"} />
      {" "}
      <ca-comment data-v={"description: Older adults who want company and practical help with routine, low-risk errands. Learn features, benefits, service limits and how to request help."} />
      {" "}
      <section className="hero home svc-hero">
        <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
          <div>
            <span className="eyebrow">
              {"Home & recovery support"}
            </span>
            <h1>
              {"Elderly Daily Companion & Errands"}
            </h1>
            <p>
              {"Older adults who want company and practical help with routine, low-risk errands."}
            </p>
            <div className="actions">
              <a className="btn" href={"/dashboard/?next=book&service=elder-companion"}>
                {"Request this service"}
              </a>
              <a className="btn secondary" href="/contact/">
                {"Ask our team"}
              </a>
            </div>
            <p className="hero-assurance">
              {"We confirm location coverage, provider credentials where applicable, availability and charges before booking."}
            </p>
          </div>
          <img className="w-full h-auto aspect-4/3 object-cover rounded-2xl" src={"https://images.unsplash.com/photo-1762955911431-4c44c7c3f408?auto=format&fit=crop&q=70&w=900"} alt="Companion spending time with an elderly couple" width="900" height="675" />
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Who needs this?"}
            </span>
            <h2>
              {"Is this service right for your situation?"}
            </h2>
            <p>
              {"Older adults who want company and practical help with routine, low-risk errands."}
            </p>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <h3>
                {"What it helps with"}
              </h3>
              <p>
                {"Conversation and agreed companionship; accompany short walks only if safe and approved; grocery/essentials errands from a list; visit update to nominated family contact."}
              </p>
            </article>
            <article className="detail-panel">
              <h3>
                {"Benefits for the family"}
              </h3>
              <p>
                {"Adds social connection and practical help while giving relatives clearer visibility of routine support."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Included support"}
            </span>
            <h2>
              {"What we arrange"}
            </h2>
            <p>
              {"Exact tasks are agreed before confirmation and depend on local availability and the patient's needs."}
            </p>
          </div>
          <ul className="service-detail-list">
            <li>
              {"Conversation and agreed companionship"}
            </li>
            <li>
              {"accompany short walks only if safe and approved"}
            </li>
            <li>
              {"grocery/essentials errands from a list"}
            </li>
            <li>
              {"visit update to nominated family contact."}
            </li>
          </ul>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"How to request"}
            </span>
            <h2>
              {"From enquiry to confirmed support"}
            </h2>
          </div>
          <div className="detail-grid">
            <article className="detail-panel">
              <span className="detail-number">
                {"01"}
              </span>
              <h3>
                {"Tell us the requirement"}
              </h3>
              <p>
                {"Share the patient need, location, preferred date and any relevant instructions or authorisation."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"02"}
              </span>
              <h3>
                {"Review availability"}
              </h3>
              <p>
                {"We check coverage, provider/hospital rules, service scope and applicable charges. You approve before proceeding."}
              </p>
            </article>
            <article className="detail-panel">
              <span className="detail-number">
                {"03"}
              </span>
              <h3>
                {"Confirm and coordinate"}
              </h3>
              <p>
                {"We arrange the agreed service and share the confirmed details or handover update with the authorised contact."}
              </p>
            </article>
          </div>
        </div>
      </section>
      {" "}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <span className="eyebrow">
              {"Safety & boundaries"}
            </span>
            <h2>
              {"What this service does not do"}
            </h2>
            <p>
              {"Not medical supervision, dementia care, personal hygiene care or fall-response service. Higher-risk needs require a trained professional."}
            </p>
          </div>
          <article className="detail-panel">
            <h3>
              {"Frequently asked question"}
            </h3>
            <p>
              {"Can the companion support an older adult with frequent falls? This needs an appropriate trained care professional and clinical advice."}
            </p>
          </article>
          <div className="actions">
            <a className="btn" href={"/dashboard/?next=book&service=elder-companion"}>
              {"Request Elderly Daily Companion & Errands"}
            </a>
            <a className="btn secondary" href="/services/">
              {"Compare services"}
            </a>
          </div>
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap detail-grid">
          <article className="detail-panel">
            <h3>
              {"Keep these ready"}
            </h3>
            <ul>
              <li>
                {"Daily routine and likes"}
              </li>
              <li>
                {"Errand list"}
              </li>
              <li>
                {"Emergency contacts"}
              </li>
            </ul>
          </article>
          <article className="detail-panel">
            <h3>
              {"Can the same companion visit regularly?"}
            </h3>
            <p>
              {"You can ask for it. It depends on availability."}
            </p>
          </article>
        </div>
      </section>
    </>
  );
}
