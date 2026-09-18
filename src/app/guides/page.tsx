import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/PageHero";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/JsonLd";
import { breadcrumbSchema, webPageSchema } from "@/lib/schema";
import { guides } from "@/data/guides";
import { getGuideImage } from "@/lib/images";

const path = "/guides";
const description =
  "Premium Dubrovnik cruise planning guides — UNESCO Old Town, city walls, Mount Srđ cable car, Lokrum Island, Game of Thrones locations, food and passenger-type advice with realistic timings from Gruž port.";

export const metadata = buildMetadata({
  title: "Dubrovnik Cruise Planning Guides",
  description,
  path,
  keywords: [
    "Dubrovnik cruise guides",
    "Dubrovnik Old Town guide",
    "Dubrovnik city walls",
    "Gruž cruise port",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Planning Guides", path },
];

export default function GuidesHubPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbSchema(breadcrumbs),
          webPageSchema({ title: "Dubrovnik Cruise Planning Guides", description, path }),
        ]}
      />
      <PageHero
        title="Dubrovnik Cruise Planning Guides"
        subtitle="The definitive Dubrovnik cruise companion — UNESCO Old Town, city walls, Mount Srđ, Lokrum Island, Game of Thrones locations and practical advice for every type of passenger."
        compact
      />
      <section className="section-padding">
        <div className="container-wide">
          <Breadcrumbs items={breadcrumbs} />
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g) => {
              const img = getGuideImage(g.slug);
              return (
                <Link key={g.slug} href={`/guides/${g.slug}`} className="card-editorial group overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img src={img.src} alt={img.alt} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
                  </div>
                  <div className="p-6">
                    <h2 className="font-display text-lg font-bold text-gray-900 group-hover:text-coastal-800">{g.title}</h2>
                    <p className="mt-2 text-sm text-gray-600 line-clamp-3">{g.tagline}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
