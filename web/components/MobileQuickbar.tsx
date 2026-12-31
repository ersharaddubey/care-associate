import Link from "next/link";
import { site } from "@/lib/site";

export default function MobileQuickbar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 gap-1 border-t border-line bg-white p-2 md:hidden" aria-label="Quick actions">
      <a href={`tel:${site.phoneIn}`} className="flex items-center justify-center rounded-lg bg-brand p-3 text-sm font-semibold text-white no-underline">
        Call
      </a>
      <a href={site.whatsapp} className="flex items-center justify-center rounded-lg bg-brand p-3 text-sm font-semibold text-white no-underline">
        WhatsApp
      </a>
      <a href={`tel:${site.phoneIn}`} className="flex items-center justify-center rounded-lg bg-danger p-3 text-sm font-semibold text-white no-underline">
        Ambulance
      </a>
      <Link href="/dashboard?next=book" className="flex items-center justify-center rounded-lg bg-brand p-3 text-sm font-semibold text-white no-underline">
        Book
      </Link>
    </div>
  );
}
