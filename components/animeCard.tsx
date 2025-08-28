"use client";

import Image from "next/image";
import Link from "next/link";

interface AnimeCardProps {
  anime: {
    id: number;
    title: {
      userPreferred?: string;
      english?: string;
      romaji?: string;
    };
    coverImage?: {
      medium?: string;
      large?: string;
    };
    genres?: string[];
    averageScore?: number;
    isAdult?: boolean;
  };
}

export function AnimeCard({ anime }: AnimeCardProps) {
  const title =
    anime.title.userPreferred || anime.title.english || anime.title.romaji;
  const coverImage = anime.coverImage?.large || anime.coverImage?.medium;

  return (
    <div className="group relative overflow-hidden rounded-lg shadow-md transition-shadow hover:shadow-xl">
      {anime.isAdult && (
        <div className="absolute top-2 right-2 z-10 rounded bg-red-500 px-2 py-1 text-xs font-bold text-white">
          18+
        </div>
      )}

      <Link href={`/stream/${anime.id}`}>
        <div className="aspect-w-2 aspect-h-3">
          {coverImage ? (
            <Image
              src={coverImage}
              alt={title || "Anime"}
              width={300}
              height={450}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gray-200 dark:bg-gray-700">
              <span className="text-gray-500">No image</span>
            </div>
          )}
        </div>

        <div className="bg-white p-2 dark:bg-gray-800">
          <h3 className="line-clamp-2 min-h-[2.4em] text-sm font-semibold">
            {title}
          </h3>

          {anime.genres && anime.genres.length > 0 && (
            <p className="mt-1 line-clamp-1 text-xs text-gray-600 dark:text-gray-400">
              {anime.genres.slice(0, 2).join(", ")}
            </p>
          )}

          {typeof anime.averageScore === "number" && (
            <div className="mt-1 flex items-center">
              <span className="text-xs text-yellow-500">★</span>
              <span className="ml-1 text-xs text-gray-700 dark:text-gray-300">
                {anime.averageScore / 10}
              </span>
            </div>
          )}
        </div>
      </Link>
    </div>
  );
}
