import Link from "next/link";
import { SITE } from "@/lib/site";

const explore = [
  { href: "/shore-excursions", label: "Shore Excursions" },
  { href: "/shore-excursions/dubrovnik-highlights", label: "Dubrovnik Highlights (Editor's Choice)" },
  { href: "/guides/dubrovnik-old-town-guide", label: "Old Town Guide" },
  { href: "/guides/walking-city-walls", label: "City Walls Guide" },
  { href: "/cruise-port-guide", label: "Cruise Port Guide" },
];

const plan = [
  { href: "/cruise-planner", label: "Cruise Planner" },
  { href: "/ship-schedules", label: "Ship Schedules" },
  { href: "/compare", label: "Compare Options" },
  { href: "/compare/diy-vs-guided", label: "DIY vs Guided" },
  { href: "/faq", label: "FAQ" },
];

const company = [
  { href: "/about", label: "About" },
  { href: "/enquire", label: "Enquire" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="border-t border-coastal-900/20 bg-coastal-900 text-white">
      <div className="container-wide px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-lg font-bold">{SITE.name}</p>
            <p className="mt-3 text-sm text-white/70">{SITE.tagline}</p>
            <p className="mt-4 text-sm text-white/60">
              <a href={`mailto:${SITE.email}`} className="hover:text-white">{SITE.email}</a>
            </p>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">Explore</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {explore.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">Plan</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {plan.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-white/50">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-white/80">
              {company.map((l) => (
                <li key={l.href}><Link href={l.href} className="hover:text-white">{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          © {new Date().getFullYear()} {SITE.name}. Independent cruise planning guidance for Dubrovnik / Gruž — not affiliated with any cruise line.
        </p>
      </div>
    </footer>
  );
}
