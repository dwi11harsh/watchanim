"use client";

import { useState } from "react";
import Episode from "../components/episode";
import Search from "../components/search";

interface Anime {
  _id: string;
  name: string;
  availableEpisodes: {
    sub: number;
  };
}

export default function Home() {
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<number>(1);

  return (
    <div className="min-h-screen w-full bg-gray-900 p-6 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="mb-8 text-center text-4xl font-bold text-blue-400">
          Watch Anime
        </h1>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Search Section */}
          <div className="rounded-lg bg-gray-800 p-6">
            <h2 className="mb-4 text-2xl font-semibold text-blue-300">
              Search Anime
            </h2>
            <Search onAnimeSelect={setSelectedAnime} />
          </div>

          {/* Episode Section */}
          {selectedAnime && (
            <div className="rounded-lg bg-gray-800 p-6">
              <h2 className="mb-4 text-2xl font-semibold text-blue-300">
                {selectedAnime.name}
              </h2>
              <div className="mb-4">
                <label className="mb-2 block text-sm font-medium">
                  Select Episode:
                </label>
                <select
                  value={selectedEpisode}
                  onChange={(e) => setSelectedEpisode(Number(e.target.value))}
                  className="w-full rounded border border-gray-600 bg-gray-700 p-2 text-white"
                >
                  {Array.from(
                    { length: selectedAnime.availableEpisodes.sub },
                    (_, i) => i + 1,
                  ).map((episode) => (
                    <option key={episode} value={episode}>
                      Episode {episode}
                    </option>
                  ))}
                </select>
              </div>
              <Episode
                animeId={selectedAnime._id}
                episodeNumber={selectedEpisode}
              />
            </div>
          )}
        </div>

        {!selectedAnime && (
          <div className="mt-12 text-center text-gray-400">
            <p className="text-lg">Search for an anime to start watching!</p>
          </div>
        )}
      </div>
    </div>
  );
}
