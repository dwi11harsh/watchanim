// Media types
export type MediaType = "ANIME" | "MANGA";
export type MediaFormat =
  | "TV"
  | "TV_SHORT"
  | "MOVIE"
  | "SPECIAL"
  | "OVA"
  | "ONA"
  | "MUSIC"
  | "MANGA"
  | "NOVEL"
  | "ONE_SHOT";

// Date type that allows partial dates
export interface FuzzyDate {
  year?: number;
  month?: number;
  day?: number;
}

// Media object structure based on your schema
export interface Media {
  id: number;
  idMal?: number;
  title: {
    romaji?: string;
    english?: string;
    native?: string;
    userPreferred?: string;
  };
  type: MediaType;
  format?: MediaFormat;
  status?:
    | "FINISHED"
    | "RELEASING"
    | "NOT_YET_RELEASED"
    | "CANCELLED"
    | "HIATUS";
  description?: string;
  startDate?: FuzzyDate;
  endDate?: FuzzyDate;
  episodes?: number;
  duration?: number;
  coverImage?: {
    extraLarge?: string;
    large?: string;
    medium?: string;
    color?: string;
  };
  bannerImage?: string;
  genres?: string[];
  averageScore?: number;
  popularity?: number;
  isAdult?: boolean;
  nextAiringEpisode?: {
    airingAt: number;
    timeUntilAiring: number;
    episode: number;
  };
  streamingLinks?: {
    site: string;
    url: string;
    subbed?: boolean;
  }[];
  relations?: {
    edges: {
      node: Media;
      relationType: string;
    }[];
  };
}

// Page info for pagination
export interface PageInfo {
  total: number;
  currentPage: number;
  lastPage: number;
  hasNextPage: boolean;
  perPage: number;
}

// Paginated response
export interface MediaConnection {
  pageInfo: PageInfo;
  edges: {
    node: Media;
  }[];
}
