import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  const episode = req.nextUrl.searchParams.get("episode");

  if (!id || !episode) {
    return NextResponse.json(
      { error: "Missing required parameters: id and episode" },
      { status: 400 },
    );
  }

  const graphqlQuery = {
    query: `
      query ($showId: String!, $episodeString: String!) {
        episode(
          showId: $showId
          episodeString: $episodeString
        ) {
          episodeString
          sourceUrls
          sourceRequestName
        }
      }
    `,
    variables: {
      showId: id,
      episodeString: episode.toString(),
    },
  };

  try {
    const response = await fetch("https://api.allanime.day/api", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Referer: "https://allmanga.to",
      },
      body: JSON.stringify(graphqlQuery),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    if (data.errors) {
      return NextResponse.json(
        { error: "GraphQL errors", details: data.errors },
        { status: 400 },
      );
    }

    const episodeData = data.data?.episode;

    if (!episodeData) {
      return NextResponse.json({ error: "Episode not found" }, { status: 404 });
    }

    // Transform the response to match the expected format
    const sources =
      episodeData.sourceUrls?.map((url: string, index: number) => ({
        url,
        quality: `Source ${index + 1}`,
        type: "video",
      })) || [];

    return NextResponse.json({ sources });
  } catch (error) {
    console.error("Error fetching episode:", error);
    return NextResponse.json(
      { error: "Failed to fetch episode data" },
      { status: 500 },
    );
  }
}
