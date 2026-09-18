import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const path = "/enquire";

export const metadata = buildMetadata({
  title: "Enquire / Contact",
  description:
    "Get in touch about Dubrovnik cruise planning — shore excursions, city walls, Old Town walks and port-day questions. We're happy to help you plan.",
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Enquire", path },
];

export default function EnquirePage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "Enquire / Contact", description: "Get in touch about Dubrovnik cruise planning.", path })]} />
      <PageHero title="Enquire / Contact" subtitle="Enquire about Dubrovnik Highlights and other shore excursions, or ask about your Gruž port day." compact />
      <section className="section-padding">
        <div className="container-wide max-w-2xl">
          <Breadcrumbs items={breadcrumbs} />
          <div className="card-feature mt-6">
            <p className="text-sm text-gray-700">Use this form to register interest or ask planning questions. Email us directly at <a className="text-coastal-800 underline" href={`mailto:${SITE.email}`}>{SITE.email}</a>.</p>
            <form className="mt-6 grid gap-4" action={`mailto:${SITE.email}`} method="post" encType="text/plain">
              <div>
                <label htmlFor="name" className="mb-1 block text-sm font-medium text-gray-700">Name</label>
                <input id="name" name="name" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1 block text-sm font-medium text-gray-700">Email</label>
                <input id="email" name="email" type="email" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" />
              </div>
              <div>
                <label htmlFor="interest" className="mb-1 block text-sm font-medium text-gray-700">Interest</label>
                <select id="interest" name="interest" className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm">
                  <option>Dubrovnik Highlights</option>
                  <option>City Walls Walking Tour</option>
                  <option>Old Town Walking Tour</option>
                  <option>Cable Car Panorama</option>
                  <option>Lokrum Island</option>
                  <option>Game of Thrones Tour</option>
                  <option>Private Dubrovnik</option>
                  <option>General planning question</option>
                </select>
              </div>
              <div>
                <label htmlFor="message" className="mb-1 block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={5} className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm" placeholder="Tell us about your Dubrovnik port day, ship times and which excursion interests you..." />
              </div>
              <button type="submit" className="btn-primary">Send enquiry</button>
            </form>
          </div>
          <div className="mt-12"><PlanningLinks /></div>
        </div>
      </section>
    </>
  );
}
