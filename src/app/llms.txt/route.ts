import { NextResponse } from "next/server";
import { cmsClient } from "@/lib/cms";
import { buildBuilderProfiles } from "@/lib/builders";
import { SITE_CONFIG } from "@/lib/config";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

export async function GET() {
  const [projects, localities] = await Promise.all([
    cmsClient.getAllProjects(),
    cmsClient.getAllLocalities(),
  ]);
  const builders = buildBuilderProfiles(projects);

  const lines: string[] = [
    `# ${SITE_CONFIG.name}`,
    "",
    `> ${SITE_CONFIG.tagline} — ${SITE_CONFIG.description}`,
    "",
    `Entity: ${SITE_CONFIG.legalName}`,
    `City/Region: Pune, Maharashtra, India`,
    `Address: ${SITE_CONFIG.contact.fullAddress}`,
    `Email: ${SITE_CONFIG.contact.email}`,
    `Website: ${SITE_CONFIG.url}`,
    "",
    "## Key Directory Pages",
    `- [Home](${absoluteUrl("/")}) — Find a Home That Feels Right`,
    `- [New Launch Projects](${absoluteUrl("/new-projects-in-pune")}) — Filterable & sortable directory of Pune residential launches`,
    `- [Trending Projects](${absoluteUrl("/trending")}) — Trending new-launch communities in Pune`,
    `- [Locations Directory](${absoluteUrl("/locations")}) — Compare Pune micro-markets`,
    `- [Builders Directory](${absoluteUrl("/builders")}) — Explore projects by developer`,
    `- [Advertise With Us](${absoluteUrl("/advertise")}) — Sponsored & featured placements`,
    `- [About HomeHuntz](${absoluteUrl("/about")}) — Advisory standards & verification methodology`,
    `- [Contact](${absoluteUrl("/contact")}) — Pune contact details`,
    "",
    "## Pune Locations",
    ...localities.map(
      (loc) =>
        `- [${loc.name}](${absoluteUrl(`/new-projects-in-pune/${loc.slug}`)}): ${loc.avgStartingPrice} (${loc.priceRangePerSqFt}) — ${loc.tagline}`
    ),
    "",
    "## Builders",
    ...builders.map(
      (b) =>
        `- [${b.name}](${absoluteUrl(`/builders/${b.slug}`)}): ${b.projects.length} project(s) starting ${b.minPriceDisplay}`
    ),
    "",
    "## Residential Projects Listed",
    ...projects.map(
      (p) =>
        `- [${p.name} (${p.locality})](${absoluteUrl(`/projects/${p.slug}`)}) | Builder: ${p.builder} | Price: ${p.startingPriceDisplay} | Possession: ${p.possessionDate} | MahaRERA: ${p.rera.number} | Last updated: ${p.lastUpdated}`
    ),
    "",
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
