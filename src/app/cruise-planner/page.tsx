import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DubrovnikCruisePlanner } from "@/components/DubrovnikCruisePlanner";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { siteImages } from "@/lib/images";

const path = "/cruise-planner";

export const metadata = buildMetadata({
  title: "Dubrovnik Cruise Planner",
  description:
    "Build a personalised Dubrovnik cruise plan. Enter your arrival and departure times, party size, interests, mobility, budget and travel style — get tailored excursions, guides and a realistic day plan.",
  path,
  keywords: ["Dubrovnik cruise planner", "Dubrovnik cruise day plan", "Gruž port planning"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Cruise Planner", path },
];

export default function CruisePlannerPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "Dubrovnik Cruise Planner", description: "Build a personalised Dubrovnik cruise plan.", path })]} />
      <PageHero
        title="Dubrovnik Cruise Planner"
        subtitle="Enter your ship times, party size, interests, mobility and budget — get tailored shore excursion ideas for your Gruž port day, with realistic timing and return-to-ship confidence."
        imageSrc={siteImages.hero.src}
        imageAlt={siteImages.hero.alt}
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <DubrovnikCruisePlanner />
          <div className="mt-12">
            <PlanningLinks />
          </div>
        </div>
      </section>
    </>
  );
}
