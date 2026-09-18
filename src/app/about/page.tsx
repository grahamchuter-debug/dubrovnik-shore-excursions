import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { SITE } from "@/lib/site";

const path = "/about";

export const metadata = buildMetadata({
  title: "About Dubrovnik Shore Excursions",
  description:
    "About Dubrovnik Shore Excursions — an independent Dubrovnik cruise planning authority for port-day passengers visiting Gruž and UNESCO Old Town.",
  path,
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About", path },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), webPageSchema({ title: "About Dubrovnik Shore Excursions", description: metadata.description as string, path })]} />
      <PageHero title="About Dubrovnik Shore Excursions" subtitle="An independent planning authority for cruise passengers discovering Dubrovnik from Gruž terminal." compact />
      <section className="section-padding">
        <div className="container-wide max-w-3xl prose-body">
          <Breadcrumbs items={breadcrumbs} />
          <p>
            {SITE.name} is an independent planning resource for cruise passengers calling at Dubrovnik. Ships berth at Gruž commercial cruise terminal, about 2.5 km from Pile Gate, and our goal is to help you choose the right experience — city walls, Old Town, Mount Srđ, Lokrum or a Game of Thrones walk — based on your interests and port window.
          </p>
          <p>
            We aim to be the definitive Dubrovnik cruise planning authority, not simply another excursion catalogue. We compare options honestly: when Dubrovnik Highlights earns our Editor&apos;s Choice badge, we explain why — and we also tell you when a focused Old Town walk or independent day might suit you better.
          </p>
          <p>
            Our guides are written for real cruise timings, not generic tourism. We highlight realistic taxi times from Gruž, tender delays, walking distances, return-to-ship buffers and honest advice on when a guided tour beats going it alone.
          </p>
          <p>
            We are not affiliated with any cruise line or the Port of Dubrovnik. Ship schedules and travel times are indicative — always confirm all-aboard times with your cruise line.
          </p>
          <div className="mt-12"><PlanningLinks /></div>
        </div>
      </section>
    </>
  );
}
