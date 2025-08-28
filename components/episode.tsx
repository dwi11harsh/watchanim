"use client";

import { useState } from "react";

interface EpisodeProps {
  animeId: string;
  currentEpisode: number;
  totalEpisodes: number;
  onEpisodeChange: (episode: number) => void;
  onWatchEpisode: (episode: number) => void;
}

export function Episode({ 
  animeId, 
  currentEpisode, 
  totalEpisodes, 
  onEpisodeChange, 
  onWatchEpisode 
}: EpisodeProps) {
  const [isDub, setIsDub] = useState(false);

  const handlePreviousEpisode = () => {
    if (currentEpisode > 1) {
      onEpisodeChange(currentEpisode - 1);
    }
  };

  const handleNextEpisode = () => {
    if (currentEpisode < totalEpisodes) {
      onEpisodeChange(currentEpisode + 1);
    }
  };

  const handleWatchEpisode = () => {
    onWatchEpisode(currentEpisode);
  };

  return (
    <div className="rounded-lg bg-white p-6 shadow-sm dark:bg-gray-800">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Episode {currentEpisode} of {totalEpisodes}
        </h3>
        <div className="flex items-center gap-2">
          <label className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <input
              type="checkbox"
              checked={isDub}
              onChange={(e) => setIsDub(e.target.checked)}
              className="rounded border-gray-300 text-blue-600 focus:ring-blue-500 dark:border-gray-600"
            />
            Dub
          </label>
        </div>
      </div>

      <div className="mb-4 flex items-center justify-center gap-4">
        <button
          onClick={handlePreviousEpisode}
          disabled={currentEpisode <= 1}
          className="rounded-lg bg-gray-500 px-4 py-2 text-white transition-colors hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed dark:bg-gray-600 dark:hover:bg-gray-700 dark:disabled:bg-gray-700"
        >
          Previous
        </button>
        
        <span className="text-lg font-medium text-gray-700 dark:text-gray-300">
          Episode {currentEpisode}
        </span>
        
        <button
          onClick={handleNextEpisode}
          disabled={currentEpisode >= totalEpisodes}
          className="rounded-lg bg-gray-500 px-4 py-2 text-white transition-colors hover:bg-gray-600 disabled:bg-gray-300 disabled:cursor-not-allowed dark:bg-gray-600 dark:hover:bg-gray-700 dark:disabled:bg-gray-700"
        >
          Next
        </button>
      </div>

      <div className="flex justify-center">
        <button
          onClick={handleWatchEpisode}
          className="rounded-lg bg-blue-600 px-8 py-3 text-white transition-colors hover:bg-blue-700"
        >
          Watch Episode {currentEpisode} {isDub ? "(Dub)" : "(Sub)"}
        </button>
      </div>

      <div className="mt-4 text-center">
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Click to open in new tab for full viewing experience
        </p>
      </div>
    </div>
  );
}
