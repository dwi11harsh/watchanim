import { useEffect, useState } from "react";

interface EpisodeProps {
  animeId: string;
  episodeNumber: number;
}

interface VideoSource {
  url: string;
  quality?: string;
  type?: string;
}

interface ApiResponse {
  sources: VideoSource[];
}

export default function Episode({ animeId, episodeNumber }: EpisodeProps) {
  const [sources, setSources] = useState<VideoSource[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSources = async () => {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(
          `/api/episodes?id=${animeId}&episode=${episodeNumber}`,
        );
        if (!res.ok) {
          throw new Error("Failed to fetch episode data");
        }
        const data: ApiResponse = await res.json();
        setSources(data.sources || []); // Assume response contains video links
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred");
      } finally {
        setLoading(false);
      }
    };
    fetchSources();
  }, [animeId, episodeNumber]);

  if (loading) {
    return <div className="py-8 text-center">Loading episode...</div>;
  }

  if (error) {
    return <div className="py-8 text-center text-red-400">Error: {error}</div>;
  }

  if (sources.length === 0) {
    return (
      <div className="py-8 text-center text-gray-400">
        No video sources available
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {sources.map((source, index) => (
        <div key={index} className="rounded bg-gray-700 p-4">
          <div className="mb-2">
            <strong className="text-blue-300">Video Source {index + 1}</strong>
            {source.quality && (
              <span className="ml-2 text-sm text-gray-400">
                Quality: {source.quality}
              </span>
            )}
          </div>
          <a
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all text-blue-400 underline hover:text-blue-300"
          >
            {source.url}
          </a>
        </div>
      ))}
    </div>
  );
}
