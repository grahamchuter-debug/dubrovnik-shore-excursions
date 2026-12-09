import Link from "next/link";
import { SITE } from "@/lib/site";

const explore = [
  { href: "/shore-excursions", label: "Shore Excursions" },
  { href: "/shore-excursions/dubrovnik-highlights", label: "Small Group Highlights of Dubrovnik" },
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
        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-white/50">
          <p>© {new Date().getFullYear()} {SITE.name}. Independent cruise planning guidance for Dubrovnik / Gruž — not affiliated with any cruise line.</p>
          <p className="mt-2">WOW A TOUR LIMITED, company number 11426960. Registered office: Kintyre House, 70 High Street, Fareham, Hampshire, PO16 7BB, United Kingdom. <a className="underline hover:text-white" href="https://find-and-update.company-information.service.gov.uk/company/11426960">Companies House</a>.</p>
          <details className="mt-3">
            <summary className="cursor-pointer hover:text-white">Image credits</summary>
            <ul className="mt-2 space-y-1">
              <li>Old harbour panorama. Photograph by Diego Delso. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Casco_viejo_de_Dubrovnik,_Croacia,_2014-04-14,_DD_04.JPG">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Resized for this website.</li>
              <li>Old Town and Lokrum. Photograph by Diego Delso. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Casco_viejo_de_Dubrovnik,_Croacia,_2014-04-14,_DD_01.JPG">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Resized for this website.</li>
              <li>Homepage view from Srđ. Photograph by Diego Delso. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Casco_viejo_de_Dubrovnik,_Croacia,_2014-04-14,_DD_07.JPG">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/3.0/">CC BY-SA 3.0</a>. Resized for this website.</li>
              <li>Pile Gate. Photograph by Bernard Gagnon. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Pile_Gate,_Dubrovnik_01.jpg">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized for this website.</li>
              <li>Stradun. Photograph by Dennis G. Jarvis. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Croatia-01556_-_Stradun_Street_(10008323156).jpg">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/2.0/">CC BY-SA 2.0</a>. Resized for this website.</li>
              <li>City walls. Photograph by Bernard Gagnon. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:City_walls_of_Dubrovnik_02.jpg">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized for this website.</li>
              <li>Cable car. Photograph by Akampfer. <a className="underline hover:text-white" href="https://commons.wikimedia.org/wiki/File:Dubrovnik_Cable_Car.JPG">Source</a>. <a className="underline hover:text-white" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>. Resized for this website.</li>
            </ul>
          </details>
        </div>
      </div>
    </footer>
  );
}
