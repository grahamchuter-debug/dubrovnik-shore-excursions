import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { FAQSection } from "@/components/FAQSection";
import { PlanningLinks } from "@/components/PlanningLinks";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, faqSchema, webPageSchema } from "@/lib/schema";
import { getAllFaqs } from "@/data/faqs";

const path = "/faq";
const siteFaqs = getAllFaqs();

export const metadata = buildMetadata({
  title: "Dubrovnik Cruise FAQ",
  description:
    "Frequently asked questions about Dubrovnik cruise planning — Gruž port, shore excursions, city walls, Old Town walks and getting back to your ship.",
  path,
  keywords: ["Dubrovnik cruise port FAQ", "Dubrovnik shore excursions FAQ", "Gruž terminal FAQ"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "FAQ", path },
];

export default function FaqPage() {
  return (
    <>
      <JsonLd data={[breadcrumbSchema(breadcrumbs), faqSchema(siteFaqs), webPageSchema({ title: "Dubrovnik Cruise Planning FAQ", description: metadata.description as string, path })]} />
      <PageHero title="Dubrovnik Cruise Planning FAQ" subtitle="Practical answers for cruise passengers calling at Gruž — port logistics, walls, Old Town, Lokrum and return-to-ship timing." compact />
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <FAQSection faqs={siteFaqs} title="Frequently asked questions" />
          <div className="mt-12"><PlanningLinks /></div>
        </div>
      </section>
    </>
  );
}
