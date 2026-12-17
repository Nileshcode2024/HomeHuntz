import { NextRequest, NextResponse } from "next/server";
import { fetchGoogleReviewsServer } from "@/lib/google-places";

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const placeId = searchParams.get("placeId") || undefined;
  const projectName = searchParams.get("projectName") || "Pune Project";
  const fallbackUrl =
    searchParams.get("fallbackUrl") ||
    "https://www.google.com/maps/search/?api=1&query=Pune+Residential+Projects";

  const result = await fetchGoogleReviewsServer({
    placeId,
    fallbackUrl,
    projectName,
  });

  return NextResponse.json(result, {
    headers: {
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
