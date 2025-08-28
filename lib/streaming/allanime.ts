import {
  EpisodeStream,
  SearchResult,
  StreamingProvider,
  Subtitle,
} from "./provider";

// AllAnime API implementation
export class AllAnimeProvider implements StreamingProvider {
  private baseUrl: string;
  private apiBase: string;

  constructor() {
    this.baseUrl = "https://allanime.to";
    this.apiBase = "https://api.allanime.to/v1";
  }

  async searchAnime(query: string): Promise<SearchResult[]> {
    try {
      const response = await fetch(
        `${this.apiBase}/allanime?search=${encodeURIComponent(query)}`,
      );
      const data = await response.json();

      return data.results.map((item: any) => ({
        id: item.id,
        title: item.title,
        image: item.image,
        url: `${this.baseUrl}/anime/${item.id}`,
      }));
    } catch (error) {
      console.error("AllAnime search error:", error);
      return [];
    }
  }

  async getAnime(
    slug: string,
    episode: number,
    dub = false,
  ): Promise<EpisodeStream[]> {
    try {
      // Get the anime info first to get the episode ID
      const animeResponse = await fetch(`${this.apiBase}/anime/${slug}`);
      const animeData = await animeResponse.json();

      // Find the specific episode
      const episodeData = animeData.episodes.find(
        (ep: any) => ep.number === episode && ep.dub === dub,
      );

      if (!episodeData) {
        throw new Error(`Episode ${episode} not found`);
      }

      // Get the streaming sources for this episode
      const episodeResponse = await fetch(
        `${this.apiBase}/episode/${episodeData.id}`,
      );
      const episodeSources = await episodeResponse.json();

      // Process the sources
      return episodeSources.sources.map((source: any) => {
        const subtitles: Subtitle[] =
          source.subtitles?.map((sub: any) => ({
            url: sub.url,
            lang: sub.lang,
            langCode: sub.langCode,
          })) || [];

        return {
          url: source.url,
          quality: source.quality || "unknown",
          isM3U8: source.isM3U8,
          isDash: source.isDash,
          subtitles,
        };
      });
    } catch (error) {
      console.error("AllAnime episode fetch error:", error);
      return [];
    }
  }
}

// Helper function to get anime episodes
export async function getAnimeEpisodes(
  slug: string,
  episode: number,
  dub = false,
): Promise<{ streams: EpisodeStream[]; error?: string }> {
  try {
    const provider = new AllAnimeProvider();
    const streams = await provider.getAnime(slug, episode, dub);

    if (streams.length === 0) {
      return { streams: [], error: "No streams found for this episode" };
    }

    return { streams };
  } catch (error) {
    console.error("Error fetching anime episodes:", error);
    return {
      streams: [],
      error:
        error instanceof Error ? error.message : "Failed to fetch episodes",
    };
  }
}
