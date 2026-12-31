"use client";

import Link from "next/link";
import { site } from "@/lib/site";

/** Dashboard shell for Next.js migration.
 *  Full booking SPA from the Vite app will be ported here as client modules.
 *  Until then this page links users to booking intent and support. */
export default function DashboardPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="rounded-2xl border border-line bg-white p-8 shadow-sm">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-brand">Account</p>
        <h1 className="mb-3 text-3xl font-bold text-navy">Dashboard</h1>
        <p className="mb-6 text-muted">
          The Next.js migration is in progress. Booking, auth and associate workflows from the previous app are being moved here as pure React + Tailwind modules.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={`${site.url}/dashboard/?next=book`}
            className="inline-flex min-h-12 items-center rounded-full bg-brand px-5 font-semibold text-white no-underline hover:bg-brand-dark"
          >
            Open current booking app
          </a>
          <Link href="/contact" className="inline-flex min-h-12 items-center rounded-full border border-line bg-white px-5 font-semibold text-navy no-underline">
            Contact support
          </Link>
        </div>
      </div>
    </div>
  );
}
