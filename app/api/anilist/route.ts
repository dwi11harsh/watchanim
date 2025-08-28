import { createAnilistServerClient } from "@/lib/anilist/client";
import { NextRequest, NextResponse } from "next/server";

const TRENDING_QUERY = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: TRENDING_DESC, type: ANIME, isAdult: false) {
        id
        idMal
        title {
          romaji
          english
          userPreferred
        }
        coverImage {
          large
          medium
        }
        genres
        averageScore
        isAdult
        episodes
        status
      }
    }
  }
`;

const POPULAR_QUERY = `
  query ($page: Int, $perPage: Int) {
    Page(page: $page, perPage: $perPage) {
      media(sort: POPULARITY_DESC, type: ANIME, isAdult: false) {
        id
        idMal
        title {
          romaji
          english
          userPreferred
        }
        coverImage {
          large
          medium
        }
        genres
        averageScore
        isAdult
        episodes
        status
      }
    }
  }
`;

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "trending";
  const page = parseInt(searchParams.get("page") || "1");
  const perPage = parseInt(searchParams.get("perPage") || "20");

  try {
    const client = createAnilistServerClient();
    const query = type === "popular" ? POPULAR_QUERY : TRENDING_QUERY;

    const data = (await client.request(query, { page, perPage })) as any;

    return NextResponse.json({
      data: data.Page.media.map((media: any) => ({
        id: media.id,
        idMal: media.idMal,
        title: media.title,
        coverImage: media.coverImage,
        genres: media.genres,
        averageScore: media.averageScore,
        isAdult: media.isAdult,
        episodes: media.episodes,
        status: media.status,
      })),
    });
  } catch (error) {
    console.error("AniList API error:", error);
    return NextResponse.json(
      { error: "Failed to fetch anime data" },
      { status: 500 },
    );
  }
}
