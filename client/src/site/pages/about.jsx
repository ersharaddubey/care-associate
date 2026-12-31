export default function PAbout() {
  return (
    <>
      <ca-comment data-v={"title: About Care Associate | Our Story & Mission"} />
      {" "}
      <ca-comment data-v={"description: The story behind Care Associate and Somyalaya LLP — organised, non-medical hospital assistance for patients and families in India, with support for NRIs."} />
      {" "}
      <section className="hero">
        <div className="wrap">
          {" "}
          <div className="eyebrow">
            {"About Care Associate"}
          </div>
          {" "}
          <h1>
            {"Hospitals are hard enough. The rest should not be."}
          </h1>
          {" "}
          <p className="muted">
            {"Queues, counters, reports, pharmacy runs, admission forms and family coordination — a hospital visit is rarely just a doctor's appointment. Care Associate exists to make the practical side of that day clearer and less lonely."}
          </p>
          {" "}
        </div>
      </section>
      {" "}
      <section className="section white compact">
        <div className="wrap split">
          {" "}
          <div>
            {" "}
            <div className="eyebrow">
              {"Our story"}
            </div>
            {" "}
            <h2>
              {"It started with one too many long hospital days."}
            </h2>
            {" "}
          </div>
          {" "}
          <div className="prose">
            {" "}
            <p>
              {"A hospital visit is rarely just a doctor's appointment. Care Associate connects families with verified local associates for the practical, "}
              <strong>
                {"non-medical"}
              </strong>
              {" tasks, so you can stay with the person who matters."}
            </p>
            {" "}
            <p>
              {"Legal name: "}
              <strong>
                {"SHARAD DUBEY"}
              </strong>
              {". The Care Associate platform is operated by "}
              <strong>
                {"Somyalaya LLP"}
              </strong>
              {". We serve families in India and NRIs arranging care for parents from abroad."}
            </p>
            {" "}
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <section className="section white">
        <div className="wrap">
          {" "}
          <div className="intro">
            {" "}
            <div className="eyebrow">
              {"Our principles"}
            </div>
            {" "}
            <h2>
              {"Useful, respectful and transparent."}
            </h2>
            {" "}
          </div>
          {" "}
          <div className="grid3">
            {" "}
            <article className="tile">
              <h3>
                {"Respect"}
              </h3>
              <p>
                {"Patient dignity, privacy, consent and hospital rules always come first. No task is more important than how people are treated."}
              </p>
            </article>
            {" "}
            <article className="tile">
              <h3>
                {"Clarity"}
              </h3>
              <p>
                {"Families should understand the service, the expected task and the amount before they proceed. Surprises belong in the hospital, not in the bill for help."}
              </p>
            </article>
            {" "}
            <article className="tile">
              <h3>
                {"Accountability"}
              </h3>
              <p>
                {"Requests, status updates and handovers should be clear and traceable on the platform so everyone knows what is happening and who is responsible."}
              </p>
            </article>
            {" "}
          </div>
          {" "}
        </div>
      </section>
      {" "}
      <section className="band">
        <div className="wrap bandrow">
          {" "}
          <div>
            <h2>
              {"See how a booking works."}
            </h2>
            <p className="muted" style={{"margin":"0.5rem 0 0"}}>
              {"From request to associate on the ground — step by step."}
            </p>
          </div>
          {" "}
          <a className="btn" href="/how-it-works/">
            {"How it works →"}
          </a>
          {" "}
        </div>
      </section>
    </>
  );
}
