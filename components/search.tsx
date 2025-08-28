import { useState } from "react";

interface Anime {
  _id: string;
  name: string;
  availableEpisodes: {
    sub: number;
  };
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

  const handleSearch = async (): Promise<void> => {
    const res = await fetch(`/api/search?query=${encodeURIComponent(query)}`);
    const data: SearchResponse = await res.json();
    setResults(data.data.shows.edges);
  };

  return (
    <div>
      <div className="mb-4 flex gap-2">
        <input
          type="text"
          value={query}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setQuery(e.target.value)
          }
          placeholder="Search anime..."
          className="flex-1 rounded border border-gray-600 bg-gray-700 p-2 text-white"
          onKeyPress={(e) => e.key === "Enter" && handleSearch()}
        />
        <button
          onClick={handleSearch}
          className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Search
        </button>
      </div>

      <div className="max-h-96 space-y-2 overflow-y-auto">
        {results.map((anime: Anime) => (
          <div
            key={anime._id}
            onClick={() => onAnimeSelect(anime)}
            className="cursor-pointer rounded bg-gray-700 p-3 transition-colors hover:bg-gray-600"
          >
            <h3 className="font-semibold text-blue-300">{anime.name}</h3>
            <p className="text-sm text-gray-300">
              Episodes: {anime.availableEpisodes.sub}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
