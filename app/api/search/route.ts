import { searchMedia } from "@/lib/anilist/action";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get("query");

  if (!query) {
    return NextResponse.json(
      { error: "Query parameter is required" },
      { status: 400 },
    );
  }

  try {
    const result = await searchMedia(query, "ANIME", 1, 20, false);

    if (!result) {
      return NextResponse.json(
        { error: "Failed to search anime" },
        { status: 500 },
      );
    }

    return NextResponse.json({
      data: {
        shows: {
          edges: result.media.map((media) => ({
            _id: media.id.toString(),
            name:
              media.title.userPreferred ||
              media.title.english ||
              media.title.romaji,
            availableEpisodes: {
              sub: media.episodes || 0,
            },
            coverImage: media.coverImage,
            genres: media.genres,
            averageScore: media.averageScore,
            isAdult: media.isAdult,
          })),
        },
      },
    });
  } catch (error) {
    console.error("Search error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
