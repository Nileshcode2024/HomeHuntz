import { cmsClient } from "@/lib/cms";
import { buildPageMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { ListingsExplorer } from "@/components/ListingsExplorer";
import { JsonLd } from "@/components/JsonLd";
import { SITE_CONFIG } from "@/lib/config";

export const revalidate = 300;

export const metadata = buildPageMetadata({
  title:
    "New Launch Projects in Pune | Filter 1, 2, 3 & 4 BHK Flats | HomeHuntz",
  description:
    "Explore and filter new-launch residential projects in Pune by locality, budget, BHK, and possession year. Verified MahaRERA numbers across Hinjewadi, Mahalunge, Balewadi, Wakad, Punawale, Tathawade, and Ravet.",
  path: "/new-projects-in-pune",
});

export default async function AllListingsPage() {
  const [projects, localities] = await Promise.all([
    cmsClient.getAllProjects(),
    cmsClient.getAllLocalities(),
  ]);

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "New Residential Projects in Pune",
    description:
      "Directory of MahaRERA-registered new-launch, under-construction, and ready-to-move apartments across Pune.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        name: p.name,
        url: `${SITE_CONFIG.url}/projects/${p.slug}`,
      })),
    },
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd data={itemListSchema} />
      <Breadcrumbs
        items={[
          { name: "Home", path: "/" },
          { name: "New Launch Projects", path: "/new-projects-in-pune" },
        ]}
      />

      <h1 className="sr-only">New Launch Residential Projects in Pune</h1>

      <ListingsExplorer projects={projects} localities={localities} />
    </div>
  );
}
