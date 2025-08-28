"use client";

import { AnimeCard } from "@/components/animeCard";
import { Episode } from "@/components/episode";
import { Hello } from "@/components/hello";
import Search from "@/components/search";
import { useEffect, useState } from "react";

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

interface AniListAnime {
  id: number;
  idMal?: number;
  title: {
    romaji?: string;
    english?: string;
    userPreferred?: string;
  };
  coverImage?: {
    large?: string;
    medium?: string;
  };
  genres?: string[];
  averageScore?: number;
  isAdult?: boolean;
  episodes?: number;
  status?: string;
}

export default function Home() {
  const [selectedAnime, setSelectedAnime] = useState<Anime | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<number>(1);
  const [trendingAnime, setTrendingAnime] = useState<AniListAnime[]>([]);
  const [popularAnime, setPopularAnime] = useState<AniListAnime[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"trending" | "popular">(
    "trending",
  );

  useEffect(() => {
    fetchTrendingAnime();
    fetchPopularAnime();
  }, []);

  const fetchTrendingAnime = async () => {
    try {
      const response = await fetch("/api/anilist?type=trending&perPage=12");
      const data = await response.json();
      setTrendingAnime(data.data || []);
    } catch (error) {
      console.error("Error fetching trending anime:", error);
    }
  };

  const fetchPopularAnime = async () => {
    try {
      const response = await fetch("/api/anilist?type=popular&perPage=12");
      const data = await response.json();
      setPopularAnime(data.data || []);
    } catch (error) {
      console.error("Error fetching popular anime:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAnimeSelect = (anime: Anime) => {
    setSelectedAnime(anime);
    setSelectedEpisode(1);
  };

  const handleEpisodeChange = (episode: number) => {
    setSelectedEpisode(episode);
  };

  const handleWatchEpisode = (episode: number) => {
    if (selectedAnime) {
      window.open(`/stream/${selectedAnime._id}/episode/${episode}`, "_blank");
    }
  };

  const handleGreeting = (message: string) => {
    console.log("Greeting:", message);
  };

  const convertToAnimeCardFormat = (anime: AniListAnime) => ({
    id: anime.id,
    title: anime.title,
    coverImage: anime.coverImage,
    genres: anime.genres,
    averageScore: anime.averageScore,
    isAdult: anime.isAdult,
  });

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-center">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <Hello onGreeting={handleGreeting} />
      </div>

      {/* Search Section */}
      <div className="mb-12">
        <h2 className="mb-4 text-2xl font-semibold text-gray-900 dark:text-white">
          Search Anime
        </h2>
        <Search onAnimeSelect={handleAnimeSelect} />
      </div>

      {/* Selected Anime Info */}
      {selectedAnime && (
        <div className="mb-8">
          <div className="mb-4 rounded-lg bg-gray-100 p-6 dark:bg-gray-800">
            <h3 className="mb-2 text-xl font-semibold text-gray-900 dark:text-white">
              Selected: {selectedAnime.name}
            </h3>
            <p className="text-gray-600 dark:text-gray-400">
              Available Episodes: {selectedAnime.availableEpisodes.sub}
            </p>
          </div>

          <Episode
            animeId={selectedAnime._id}
            currentEpisode={selectedEpisode}
            totalEpisodes={selectedAnime.availableEpisodes.sub}
            onEpisodeChange={handleEpisodeChange}
            onWatchEpisode={handleWatchEpisode}
          />
        </div>
      )}

      {/* Anime Lists */}
      <div className="mb-8">
        <div className="mb-4 flex border-b border-gray-200 dark:border-gray-700">
          <button
            onClick={() => setActiveTab("trending")}
            className={`px-4 py-2 font-medium ${
              activeTab === "trending"
                ? "border-b-2 border-blue-500 text-blue-500"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            Trending Now
          </button>
          <button
            onClick={() => setActiveTab("popular")}
            className={`px-4 py-2 font-medium ${
              activeTab === "popular"
                ? "border-b-2 border-blue-500 text-blue-500"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            Popular Anime
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {(activeTab === "trending" ? trendingAnime : popularAnime).map(
            (anime) => (
              <AnimeCard
                key={anime.id}
                anime={convertToAnimeCardFormat(anime)}
              />
            ),
          )}
        </div>

        {activeTab === "trending" && trendingAnime.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No trending anime available
          </p>
        )}

        {activeTab === "popular" && popularAnime.length === 0 && (
          <p className="text-center text-gray-500 dark:text-gray-400">
            No popular anime available
          </p>
        )}
      </div>

      {/* Footer */}
      <div className="mt-12 border-t border-gray-200 pt-8 text-center dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">
          Powered by AniList API and AllAnime
        </p>
      </div>
    </div>
  );
}
