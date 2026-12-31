export const site = {
  name: "Care Associate",
  url: "https://careassociate.in",
  apiUrl: process.env.NEXT_PUBLIC_API_URL || "https://server-beryl-three-35.vercel.app",
  phoneIn: "+918922096699",
  phoneInDisplay: "+91 89220 96699",
  phoneUs: "+19179094940",
  phoneUsDisplay: "+1 917 909 4940",
  whatsapp: "https://wa.me/918922096699",
  email: "support@careassociate.in",
  playStore: "https://play.google.com/store/apps/details?id=com.careassociate.app",
  company: {
    legalName: "Somyalaya LLP",
    merchantLegalName: "SHARAD DUBEY",
    offices: [
      {
        label: "India office",
        lines: ["No. 42, 3rd Floor, 100 Feet Road", "Indiranagar", "Bengaluru, Karnataka 560038", "India"],
      },
      {
        label: "United States office",
        lines: ["423B Jericho Ct", "Richland, WA 99352", "United States"],
      },
    ],
  },
} as const;

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/hospital-network", label: "Patient Network" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/safety", label: "Safety" },
] as const;

export const navMore = [
  { href: "/jobs", label: "Jobs" },
  { href: "/refer-and-earn", label: "Refer & Earn" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
  { href: "/dashboard?auth=login", label: "Sign in" },
  { href: "/dashboard?auth=register&role=helper", label: "Join as an associate" },
] as const;
