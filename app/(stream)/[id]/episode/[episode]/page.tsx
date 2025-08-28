import { VideoPlayer } from "@/components/videoPlayer";
import { getMedia } from "@/lib/anilist/action";
import { getAnimeEpisodes } from "@/lib/streaming/allanime";

interface EpisodePageProps {
  params: {
    id: string;
    episode: string;
  };
  searchParams: {
    dub?: string;
  };
}

export default async function EpisodePage({
  params,
  searchParams,
}: EpisodePageProps) {
  const mediaId = parseInt(params.id);
  const episodeNumber = parseInt(params.episode);
  const isDub = searchParams.dub === "true";

  // Fetch media info from AniList
  const media = await getMedia(mediaId);

  if (!media) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-red-500">Anime not found</h1>
      </div>
    );
  }

  // Get the slug from AniList data or use media ID
  const slug = media.idMal?.toString() || mediaId.toString();

  // Fetch episode streams
  const { streams, error } = await getAnimeEpisodes(slug, episodeNumber, isDub);

  if (error || streams.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-red-500">
          Error loading episode
        </h1>
        {error && (
          <p className="mt-2 text-gray-600 dark:text-gray-400">{error}</p>
        )}
      </div>
    );
  }

  // Use the highest quality stream by default
  const bestStream = streams.sort(
    (a, b) => parseInt(b.quality) - parseInt(a.quality),
  )[0];

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="mb-6">
        <h1 className="mb-2 text-2xl font-bold">{media.title.userPreferred}</h1>
        <p className="text-lg text-gray-600 dark:text-gray-400">
          Episode {episodeNumber} {isDub ? "(Dub)" : "(Sub)"}
        </p>
      </div>

      <div className="mx-auto max-w-4xl">
        <VideoPlayer
          streamUrl={bestStream.url}
          subtitles={bestStream.subtitles}
          title={media.title.userPreferred}
          episodeNumber={episodeNumber}
        />
      </div>

      {streams.length > 1 && (
        <div className="mx-auto mt-6 max-w-4xl">
          <h2 className="mb-3 text-xl font-semibold">Quality Options</h2>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {streams.map((stream, index) => (
              <button
                key={index}
                className={`rounded border p-2 ${
                  stream === bestStream
                    ? "border-blue-500 bg-blue-500/10"
                    : "border-gray-300 hover:border-blue-400 dark:border-gray-600"
                }`}
              >
                {stream.quality}p
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mx-auto mt-8 max-w-4xl">
        <h2 className="mb-3 text-xl font-semibold">Episodes</h2>
        {/* Episode list would go here */}
      </div>
    </div>
  );
}
