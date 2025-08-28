import { createAnilistServerClient } from "./client";
import { MEDIA_QUERY, SEARCH_MEDIA_QUERY } from "./query";

import { Media } from "./types";

// Server action to get a single media item
export async function getMedia(id: number): Promise<Media | null> {
  try {
    const client = createAnilistServerClient();
    const variables = { id };
    const data = await client.request<{ Media: Media }>(MEDIA_QUERY, variables);

    return data.Media || null;
  } catch (error) {
    console.error("Error fetching media:", error);
    return null;
  }
}

// Server action to search media
export async function searchMedia(
  query: string,
  type: "ANIME" | "MANGA" = "ANIME",
  page = 1,
  perPage = 20,
  isAdult = false,
): Promise<{ media: Media[]; pageInfo: any } | null> {
  try {
    const client = createAnilistServerClient();
    const variables = {
      search: query,
      type,
      page,
      perPage,
      isAdult,
    };

    const data = await client.request<{
      Page: { media: Media[]; pageInfo: any };
    }>(SEARCH_MEDIA_QUERY, variables);

    return {
      media: data.Page.media,
      pageInfo: data.Page.pageInfo,
    };
  } catch (error) {
    console.error("Error searching media:", error);
    return null;
  }
}
