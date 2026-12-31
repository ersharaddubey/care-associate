import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Services",
  description: "Hospital and home assistance services from Care Associate.",
};

const groups = [
  {
    id: "hospital",
    title: "Hospital assistance",
    items: [
      ["opd-registration", "OPD registration"],
      ["doctor-appointment-assistance", "Doctor appointment assistance"],
      ["queue-assistance", "Queue assistance"],
      ["token-booking", "Token booking"],
      ["admission-support", "Admission support"],
      ["insurance-paperwork", "Insurance paperwork"],
      ["reports-collection", "Reports collection"],
      ["pharmacy-collection", "Pharmacy collection"],
      ["billing-assistance", "Billing assistance"],
      ["patient-companion", "Patient companion"],
    ],
  },
  {
    id: "home-care",
    title: "Home care",
    items: [
      ["bedside-attendant", "Bedside attendant"],
      ["hospital-to-home-transfer", "Hospital to home transfer"],
      ["medical-equipment-rental", "Medical equipment rental"],
      ["home-diagnostic-booking", "Home diagnostic booking"],
      ["home-physiotherapy-booking", "Home physiotherapy booking"],
      ["elderly-companion-errands", "Elderly companion & errands"],
      ["blood-bank-availability", "Blood bank availability"],
    ],
  },
];

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="mb-2 block text-sm font-semibold text-brand">Catalogue</span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-navy">Services</h1>
        <p className="text-muted">Non-medical assistance only. Clinical care stays with hospital teams and licensed providers.</p>
      </div>
      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mb-12">
          <h2 className="mb-5 text-2xl font-bold text-navy">{g.title}</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map(([slug, label]) => (
              <Link
                key={slug}
                href={`/${slug}`}
                className="rounded-2xl border border-line bg-white px-5 py-4 font-semibold text-navy no-underline shadow-sm transition hover:border-brand hover:text-brand"
              >
                {label}
              </Link>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
