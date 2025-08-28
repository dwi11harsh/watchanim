import { useState } from "react";

interface Anime {
  _id: string;
  name: string;
  availableEpisodes: {
    sub: number;
  };
  coverImage?: {
    large?: string;
    medium?: string;
  };
  genres?: string[];
  averageScore?: number;
  isAdult?: boolean;
}

interface SearchResponse {
  data: {
    shows: {
      edges: Anime[];
    };
  };
}

interface SearchProps {
  onAnimeSelect: (anime: Anime) => void;
}

export default function Search({ onAnimeSelect }: SearchProps) {
  const [query, setQuery] = useState<string>("");
  const [results, setResults] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (): Promise<void> => {
    if (!query.trim()) return;
    
    setLoading(true);
    setSearched(true);
    
    try {
      const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
      const data: SearchResponse = await res.json();
      setResults(data.data.shows.edges);
    } catch (error) {
      console.error('Search error:', error);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuery(e.target.value)
          }
          placeholder="Search anime by title..."
          className="flex-1 rounded-lg border border-gray-300 bg-white p-3 text-gray-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 dark:border-gray-600 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400"
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        <button
          onClick={handleSearch}
          disabled={loading || !query.trim()}
          className="rounded-lg bg-blue-600 px-6 py-3 text-white transition-colors hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
        >
          {loading ? (
            <div className="flex items-center">
              <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
              Searching...
            </div>
          ) : (
            "Search"
          )}
        </button>
      </div>

      {searched && (
        <div className="rounded-lg border border-gray-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
          <div className="max-h-96 space-y-1 overflow-y-auto p-2">
            {loading ? (
              <div className="flex items-center justify-center py-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
              </div>
            ) : results.length > 0 ? (
              results.map((anime: Anime) => (
                <div
                  key={anime._id}
                  onClick={() => onAnimeSelect(anime)}
                  className="flex cursor-pointer items-center gap-3 rounded-lg p-3 transition-colors hover:bg-gray-50 dark:hover:bg-gray-700"
                >
                  {anime.coverImage?.medium && (
                    <img
                      src={anime.coverImage.medium}
                      alt={anime.name}
                      className="h-12 w-8 rounded object-cover"
                    />
                  )}
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {anime.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                      <span>Episodes: {anime.availableEpisodes.sub}</span>
                      {anime.averageScore && (
                        <span className="flex items-center">
                          <span className="text-yellow-500">★</span>
                          <span className="ml-1">{anime.averageScore / 10}</span>
                        </span>
                      )}
                      {anime.genres && anime.genres.length > 0 && (
                        <span>{anime.genres.slice(0, 2).join(", ")}</span>
                      )}
                    </div>
                  </div>
                  {anime.isAdult && (
                    <span className="rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
                      18+
                    </span>
                  )}
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-gray-500 dark:text-gray-400">
                No anime found for "{query}"
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
