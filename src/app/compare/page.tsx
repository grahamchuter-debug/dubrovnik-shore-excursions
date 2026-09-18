import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { comparisons } from "@/data/comparisons";

const path = "/compare";
const description =
  "Honest comparisons for Dubrovnik cruise passengers — city walls vs cable car, Lokrum vs Old Town, DIY vs guided, Game of Thrones vs historic tours, and the best excursions for first-time visitors.";

export const metadata = buildMetadata({
  title: "Compare Dubrovnik Cruise Options",
  description,
  path,
  keywords: ["Dubrovnik excursion comparison", "city walls vs cable car", "DIY vs guided Dubrovnik"],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Compare", path },
];

export default function CompareHubPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({ title: "Compare Dubrovnik Cruise Options", description, path }),
        ]}
      />
      <PageHero
        title="Compare Dubrovnik Cruise Options"
        subtitle="Honest side-by-side guidance so you pick the right walls, cable car, island or walking day for your Gruž port window."
        compact
      />
      <section className="section-padding">
        <div className="container-wide max-w-4xl">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {comparisons.map((c) => (
              <Link key={c.slug} href={`/compare/${c.slug}`} className="nav-card">
                <h2 className="font-display text-base font-bold text-gray-900">{c.title}</h2>
                <p className="mt-1 text-sm text-gray-600 line-clamp-3">{c.summary}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
