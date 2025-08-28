// Interface that all streaming providers must implement
export interface StreamingProvider {
  getAnime(
    slug: string,
    episode: number,
    dub?: boolean,
  ): Promise<EpisodeStream[]>;
  searchAnime(query: string): Promise<SearchResult[]>;
}

export interface EpisodeStream {
  url: string;
  quality: string;
  isM3U8?: boolean;
  isDash?: boolean;
  subtitles?: Subtitle[];
}

export interface Subtitle {
  url: string;
  lang: string;
  langCode: string;
}

export interface SearchResult {
  id: string;
  title: string;
  image: string;
  url: string;
}
