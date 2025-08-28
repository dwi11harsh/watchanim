import { AllAnimeProvider } from "@/lib/streaming/allanime";
import type { NextRequest } from "next/server";

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug");
  const episode = searchParams.get("episode");
  const dub = searchParams.get("dub") === "true";

  if (!slug || !episode) {
    return Response.json(
      { error: "Missing required parameters" },
      { status: 400 },
    );
  }

  try {
    const provider = new AllAnimeProvider();
    const streams = await provider.getAnime(slug, parseInt(episode), dub);

    return Response.json({ streams });
  } catch (error) {
    console.error("Streaming provider error:", error);
    return Response.json(
      { error: "Failed to fetch episode streams" },
      { status: 500 },
    );
  }
}
