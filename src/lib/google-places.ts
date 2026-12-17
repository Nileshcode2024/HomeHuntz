import type { GoogleReviewsResult } from "./cms/types";

/**
 * Fetches live Google Place reviews strictly server-side using GOOGLE_PLACES_API_KEY.
 * Never exposes the API key to the browser. Falls back gracefully if key or Place ID is missing.
 */
export async function fetchGoogleReviewsServer({
  placeId,
  fallbackUrl,
  projectName,
}: {
  placeId?: string;
  fallbackUrl: string;
  projectName: string;
}): Promise<GoogleReviewsResult> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY;

  if (!apiKey || !placeId) {
    return {
      isLive: false,
      reviews: [],
      googleMapsUrl: fallbackUrl,
      attribution: "Powered by Google",
      statusMessage: !apiKey
        ? `Live Google Maps ratings and resident reviews for ${projectName} can be viewed directly on Google Maps.`
        : `Google Maps listing for ${projectName} is available directly on Google.`,
    };
  }

  try {
    // Google Places API (New) v1 endpoint
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(
      placeId
    )}`;

    const res = await fetch(endpoint, {
      method: "GET",
      headers: {
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "id,displayName,rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: 86400 },
    });

    if (!res.ok) {
      throw new Error(`Google Places API returned ${res.status}`);
    }

    const data = (await res.json()) as {
      rating?: number;
      userRatingCount?: number;
      googleMapsUri?: string;
      reviews?: Array<{
        rating?: number;
        relativePublishTimeDescription?: string;
        text?: { text?: string };
        authorAttribution?: { displayName?: string; uri?: string };
      }>;
    };

    const reviews = (data.reviews ?? []).slice(0, 5).map((r) => ({
      authorName: r.authorAttribution?.displayName || "Google Reviewer",
      authorUri: r.authorAttribution?.uri,
      rating: r.rating ?? 5,
      relativeTimeDescription: r.relativePublishTimeDescription || "Recently",
      text: r.text?.text || "",
    }));

    return {
      isLive: true,
      rating: data.rating,
      reviewCount: data.userRatingCount,
      reviews,
      googleMapsUrl: data.googleMapsUri || fallbackUrl,
      attribution: "Powered by Google",
    };
  } catch {
    return {
      isLive: false,
      reviews: [],
      googleMapsUrl: fallbackUrl,
      attribution: "Powered by Google",
      statusMessage:
        "Unable to load live Google reviews at the moment. View verified buyer & visitor reviews directly on Google.",
    };
  }
}
