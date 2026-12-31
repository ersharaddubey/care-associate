import Link from "next/link";
import { site } from "@/lib/site";

const services = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/jobs", label: "Jobs" },
  { href: "/for-associates", label: "For Associates" },
  { href: "/refer-and-earn", label: "Refer & Earn" },
  { href: "/safety", label: "Safety" },
  { href: "/about", label: "About us" },
];

const homeCare = [
  { href: "/bedside-attendant", label: "Bedside attendant" },
  { href: "/hospital-to-home-transfer", label: "Hospital to home" },
  { href: "/medical-equipment-rental", label: "Equipment rental" },
  { href: "/home-diagnostic-booking", label: "Home diagnostics" },
  { href: "/home-physiotherapy-booking", label: "Home physiotherapy" },
  { href: "/elderly-companion-errands", label: "Elderly companion" },
  { href: "/blood-bank-availability", label: "Blood bank help" },
];

const help = [
  { href: "/contact", label: "Contact" },
  { href: "/faq", label: "FAQ" },
  { href: "/grievance", label: "Grievance" },
  { href: `mailto:${site.email}`, label: "Email support" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/refund-cancellation", label: "Refund & Cancellation" },
];

function Col({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <nav className="flex flex-col gap-2 rounded-2xl border border-white/15 bg-white/5 p-5" aria-label={title}>
      <b className="mb-1 block border-b border-white/15 pb-2 text-xs font-bold uppercase tracking-widest text-teal-200">
        {title}
      </b>
      {items.map((item) =>
        item.href.startsWith("mailto:") ? (
          <a key={item.href} href={item.href} className="text-sm text-slate-200 no-underline hover:text-white hover:underline">
            {item.label}
          </a>
        ) : (
          <Link key={item.href} href={item.href} className="text-sm text-slate-200 no-underline hover:text-white hover:underline">
            {item.label}
          </Link>
        )
      )}
    </nav>
  );
}

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-[#0A3A6B] via-brand-dark to-brand text-slate-200" role="contentinfo">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-8 max-w-xl">
          <Link href="/" className="mb-3 inline-flex items-center gap-3 text-white no-underline">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-bright to-brand-dark text-sm font-extrabold">
              CA
            </span>
            <span>
              <strong className="block text-base">Care Associate</strong>
              <small className="text-sm font-medium text-slate-300">Non-medical hospital assistance</small>
            </span>
          </Link>
          <p className="m-0 text-sm leading-relaxed text-slate-300">
            Practical help for hospital visits — queues, reports, paperwork and companion support. Not a hospital and not an emergency service.
          </p>
        </div>

        <div className="mb-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
          <Col title="Services" items={services} />
          <Col title="Home care" items={homeCare} />
          <Col title="Help & legal" items={help} />
        </div>

        <div className="mb-6 grid gap-3 sm:grid-cols-3" aria-label="Support contacts">
          {[
            { href: `tel:${site.phoneIn}`, small: "India support", strong: site.phoneInDisplay },
            { href: `tel:${site.phoneUs}`, small: "USA / NRI support", strong: site.phoneUsDisplay },
            { href: site.whatsapp, small: "Message us", strong: "WhatsApp" },
          ].map((c) => (
            <a
              key={c.href}
              href={c.href}
              className="flex min-h-[84px] items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-4 text-white no-underline transition hover:bg-white/10"
            >
              <span className="grid">
                <small className="text-xs text-slate-300">{c.small}</small>
                <strong className="text-sm font-semibold">{c.strong}</strong>
              </span>
            </a>
          ))}
        </div>

        <div className="rounded-2xl border border-white/15 bg-white/5 p-5">
          <b className="mb-3 block border-b border-white/15 pb-2 text-xs font-bold uppercase tracking-widest text-teal-200">
            Office address
          </b>
          <div className="grid gap-4 sm:grid-cols-2">
            {site.company.offices.map((o) => (
              <p key={o.label} className="m-0 text-sm leading-relaxed text-slate-300">
                <b className="mb-1 block text-white">{o.label}</b>
                {o.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            ))}
          </div>
          <p className="mt-4 border-t border-white/15 pt-3 text-xs text-slate-400">
            Operated by {site.company.legalName}. © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
        </div>

        <p className="mt-6 border-t border-white/15 pt-4 text-sm text-slate-300">
          Life-threatening emergency? Call{" "}
          <a href="tel:112" className="font-semibold text-white underline">
            112
          </a>{" "}
          first. Care Associate is not an ambulance or clinical provider.
        </p>
      </div>
    </footer>
  );
}
