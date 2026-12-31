import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "How it works",
  description: "How Care Associate hospital assistance booking works from request to handover.",
};

const steps = [
  { t: "Choose the task", d: "Pick hospital assistance, home care support, or a token booking." },
  { t: "Share hospital and time", d: "Tell us the location, preferred window and any notes for the associate." },
  { t: "Verify and pay", d: "Confirm your contact details and complete secure payment." },
  { t: "Track to handover", d: "Follow updates until the task is complete and you confirm handover." },
];

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
      <div className="mb-10 max-w-2xl">
        <span className="mb-2 block text-sm font-semibold text-brand">Process</span>
        <h1 className="mb-3 text-4xl font-bold tracking-tight text-navy">How it works</h1>
        <p className="text-muted">Simple steps. Clear limits. No medical treatment from Care Associate.</p>
      </div>
      <ol className="grid gap-4 md:grid-cols-2">
        {steps.map((s, i) => (
          <li key={s.t} className="rounded-2xl border border-line bg-white p-6 shadow-sm">
            <span className="mb-3 inline-grid h-10 w-10 place-items-center rounded-full bg-sky font-bold text-brand">
              {String(i + 1).padStart(2, "0")}
            </span>
            <h2 className="mb-2 text-xl font-bold text-navy">{s.t}</h2>
            <p className="m-0 text-muted">{s.d}</p>
          </li>
        ))}
      </ol>
      <div className="mt-10">
        <Link href="/dashboard?next=book" className="inline-flex min-h-12 items-center rounded-full bg-brand px-6 font-semibold text-white no-underline hover:bg-brand-dark">
          Book assistance
        </Link>
      </div>
    </div>
  );
}
