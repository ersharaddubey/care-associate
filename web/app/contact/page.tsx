import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Care Associate for hospital assistance support in India and for NRI families.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="mb-2 block text-sm font-semibold text-brand">Contact</span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-navy">We are here to help</h1>
        <p className="text-muted">Non-medical hospital assistance. For emergencies call 112 first.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {[
          { href: `tel:${site.phoneIn}`, title: "India support", body: site.phoneInDisplay },
          { href: `tel:${site.phoneUs}`, title: "USA / NRI support", body: site.phoneUsDisplay },
          { href: site.whatsapp, title: "WhatsApp", body: "Message the team" },
          { href: `mailto:${site.email}`, title: "Email", body: site.email },
        ].map((c) => (
          <a
            key={c.href}
            href={c.href}
            className="rounded-2xl border border-line bg-white p-6 text-ink no-underline shadow-sm transition hover:border-brand"
          >
            <h2 className="mb-2 text-lg font-bold text-navy">{c.title}</h2>
            <p className="m-0 text-muted">{c.body}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
