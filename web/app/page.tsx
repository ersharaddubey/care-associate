import Link from "next/link";
import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Care Associate | Trusted hospital assistance for patients and families",
  description:
    "Book hospital assistance for queues, reports, prescribed medicine pickup, paperwork and ambulance arrangements from Care Associate.",
};

const hospitalServices = [
  { href: "/opd-registration", title: "OPD registration", desc: "Help with registration desks and first-visit paperwork." },
  { href: "/doctor-appointment-assistance", title: "Doctor appointments", desc: "Coordinate slots and follow hospital process." },
  { href: "/queue-assistance", title: "Queue assistance", desc: "Stand in line and keep your family updated." },
  { href: "/reports-collection", title: "Reports collection", desc: "Collect lab and imaging reports on your behalf." },
];

const homeServices = [
  { href: "/bedside-attendant", title: "Bedside attendant", desc: "Non-clinical support at the bedside." },
  { href: "/hospital-to-home-transfer", title: "Hospital to home", desc: "Coordinate discharge-day logistics." },
  { href: "/home-diagnostic-booking", title: "Home diagnostics", desc: "Book home sample collection where available." },
  { href: "/elderly-companion-errands", title: "Elderly companion", desc: "Companionship and simple errands." },
];

export default function HomePage() {
  return (
    <>
      <section className="bg-gradient-to-br from-[#0A3A6B] via-brand-dark to-brand px-4 py-14 text-white md:py-20 sm:px-6">
        <div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.25fr_1fr]">
          <div>
            <span className="mb-3 block text-sm font-semibold text-sky-200">Non-medical hospital assistance</span>
            <h1 className="mb-4 max-w-[14ch] text-4xl font-bold leading-tight tracking-tight md:text-5xl">
              Your hospital visit, with a helping hand.
            </h1>
            <p className="mb-6 inline-block rounded-2xl border border-white/30 bg-white/10 px-4 py-3 text-sm font-semibold leading-relaxed md:text-base">
              Token booking ₹500 flat · Queue assistance ₹1,500 / 8 hours + ₹250 per extra hour · Other services from ₹500
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                href="/dashboard?next=book"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 font-semibold text-brand-dark no-underline shadow"
              >
                Book assistance
              </Link>
              <a
                href={`tel:${site.phoneIn}`}
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/45 bg-white/10 px-6 font-semibold text-white no-underline"
              >
                Call {site.phoneInDisplay}
              </a>
            </div>
            <p className="mt-5 text-sm text-sky-100">
              For a life-threatening emergency, call{" "}
              <a href="tel:112" className="font-semibold text-white underline">
                112
              </a>{" "}
              first.
            </p>
          </div>

          <aside className="rounded-2xl border border-line bg-white p-6 text-ink shadow-lg" aria-label="Example of a booked visit">
            <p className="mb-2 flex justify-between text-sm text-muted">
              <span>Queue assistance</span>
              <span>Example</span>
            </p>
            <p className="mb-4 text-4xl font-semibold tabular-nums">
              ₹1,500
              <small className="ml-2 text-sm font-normal text-muted">for 8 hours</small>
            </p>
            <ol className="m-0 list-none space-y-0 p-0">
              {["Tell us the task", "Verify and pay", "Track to handover"].map((step, i) => (
                <li key={step} className="flex gap-4 border-t border-dashed border-line py-3 text-sm">
                  <b className="text-brand">{String(i + 1).padStart(2, "0")}</b>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </aside>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6" id="services">
        <div className="mx-auto max-w-6xl">
          <div className="mb-8 max-w-3xl">
            <span className="mb-2 block text-sm font-semibold text-brand">Our services</span>
            <h2 className="mb-3 text-3xl font-bold tracking-tight text-navy">One place for hospital and home assistance</h2>
            <p className="text-muted">
              Explore clear service pages by need. See exactly who each service is for, what it includes and what it does not include.
            </p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2">
            <article className="rounded-2xl border border-line bg-white/80 p-6 shadow-sm backdrop-blur">
              <h3 className="mb-2 text-xl font-bold text-navy">Hospital assistance</h3>
              <p className="mb-4 text-muted">OPD, appointments, queues, admission, insurance paperwork, reports, pharmacy, billing and discharge coordination.</p>
              <Link href="/services" className="font-semibold text-brand no-underline hover:underline">
                View hospital services →
              </Link>
            </article>
            <article className="rounded-2xl border border-line bg-white/80 p-6 shadow-sm backdrop-blur">
              <h3 className="mb-2 text-xl font-bold text-navy">Home care support</h3>
              <p className="mb-4 text-muted">Bedside attendant, hospital-to-home transfer, equipment rental, home diagnostics and elderly companion help.</p>
              <Link href="/services#home-care" className="font-semibold text-brand no-underline hover:underline">
                View home care →
              </Link>
            </article>
          </div>
        </div>
      </section>

      <section className="bg-white/60 px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-navy">Popular hospital tasks</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {hospitalServices.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-2xl border border-line bg-white p-5 text-ink no-underline shadow-sm transition hover:border-brand hover:shadow-md"
              >
                <h3 className="mb-2 font-bold text-navy">{s.title}</h3>
                <p className="m-0 text-sm text-muted">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6" id="home-care">
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-6 text-2xl font-bold text-navy">Home care</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {homeServices.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="rounded-2xl border border-line bg-white p-5 text-ink no-underline shadow-sm transition hover:border-brand hover:shadow-md"
              >
                <h3 className="mb-2 font-bold text-navy">{s.title}</h3>
                <p className="m-0 text-sm text-muted">{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="px-4 py-14 sm:px-6">
        <div className="mx-auto max-w-6xl rounded-2xl bg-gradient-to-br from-[#0A3A6B] to-brand p-8 text-white md:p-10">
          <h2 className="mb-3 text-2xl font-bold">Need help at a hospital?</h2>
          <p className="mb-6 max-w-2xl text-sky-100">
            Request assistance online or call the team. For a life-threatening emergency, call 112 first.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/dashboard?next=book" className="inline-flex min-h-12 items-center rounded-full bg-white px-6 font-semibold text-brand-dark no-underline">
              Book assistance
            </Link>
            <a href={`tel:${site.phoneIn}`} className="inline-flex min-h-12 items-center rounded-full border border-white/40 px-6 font-semibold text-white no-underline">
              Call {site.phoneInDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
