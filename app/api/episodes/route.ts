import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");

  const graphqlQuery = {
    query: `
      query ($showId: String!) {
        show(_id: $showId) {
          _id
          availableEpisodesDetail
        }
      }
    `,
    variables: { showId: id },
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
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch episodes" },
      { status: 500 },
    );
  }
}
