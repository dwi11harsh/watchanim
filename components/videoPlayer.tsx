"use client";

import Hls from "hls.js";
import { useEffect, useRef, useState } from "react";

interface VideoPlayerProps {
  streamUrl: string;
  subtitles?: { url: string; lang: string; langCode: string }[];
  title?: string;
  episodeNumber?: number;
  onTimeUpdate?: (time: number) => void;
  onEnded?: () => void;
}

export function VideoPlayer({
  streamUrl,
  subtitles = [],
  title,
  episodeNumber,
  onTimeUpdate,
  onEnded,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isHls, setIsHls] = useState(false);
  const [currentSubtitle, setCurrentSubtitle] = useState<string | null>(null);
  const [subtitleTracks, setSubtitleTracks] = useState<TextTrack[]>([]);
  const hlsRef = useRef<Hls | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Clean up any previous HLS instance
    if (hlsRef.current) {
      hlsRef.current.destroy();
      hlsRef.current = null;
    }

    // Check if we need HLS
    const isM3U8 = streamUrl.endsWith(".m3u8");
    setIsHls(isM3U8);

    if (isM3U8 && Hls.isSupported()) {
      // Initialize HLS
      const hls = new Hls();
      hlsRef.current = hls;
      hls.loadSource(streamUrl);
      hls.attachMedia(video);

      hls.on(Hls.Events.MANIFEST_PARSED, () => {
        video.play().catch((e) => console.error("Autoplay failed:", e));
      });

      hls.on(Hls.Events.ERROR, (_, data) => {
        if (data.fatal) {
          switch (data.type) {
            case Hls.ErrorTypes.NETWORK_ERROR:
              hls.startLoad();
              break;
            case Hls.ErrorTypes.MEDIA_ERROR:
              hls.recoverMediaError();
              break;
            default:
              hls.destroy();
              break;
          }
        }
      });
    } else {
      // Regular video
      video.src = streamUrl;
      video.play().catch((e) => console.error("Autoplay failed:", e));
    }

    // Add time update listener
    const handleTimeUpdate = () => {
      if (onTimeUpdate && video.currentTime) {
        onTimeUpdate(video.currentTime);
      }

      // Handle subtitles
      if (subtitleTracks.length > 0) {
        const currentTime = video.currentTime;
        let subtitleText = null;

        for (const track of subtitleTracks) {
          const cues = Array.from(track.cues as any);
          for (const cue of cues) {
            const vttCue = cue as VTTCue;
            if (
              currentTime >= vttCue.startTime &&
              currentTime <= vttCue.endTime
            ) {
              subtitleText = vttCue.text;
              break;
            }
          }

          if (subtitleText) break;
        }

        setCurrentSubtitle(subtitleText);
      }
    };

    video.addEventListener("timeupdate", handleTimeUpdate);
    video.addEventListener("ended", onEnded || (() => {}));

    // Load subtitles
    const tracks: TextTrack[] = [];

    subtitles.forEach((sub) => {
      const track = video.addTextTrack("subtitles", sub.lang, sub.langCode);
      track.mode = "hidden";

      fetch(sub.url)
        .then((response) => response.text())
        .then((data) => {
          // Parse WebVTT or SRT
          // This is simplified - you'd need a proper parser
          const cues = parseSubtitles(data);
          cues.forEach((cue) => track.addCue(cue));
        })
        .catch(console.error);

      tracks.push(track);
    });

    setSubtitleTracks(tracks);

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate);
      video.removeEventListener("ended", onEnded || (() => {}));

      if (hlsRef.current) {
        hlsRef.current.destroy();
        hlsRef.current = null;
      }
    };
  }, [streamUrl, subtitles, onTimeUpdate, onEnded]);

  // Simple subtitle parser (simplified)
  const parseSubtitles = (subtitleText: string): VTTCue[] => {
    // This would need to handle both WebVTT and SRT formats properly
    // This is a simplified example
    const cues: VTTCue[] = [];
    const lines = subtitleText.split("\n");

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].match(/^\d+$/)) {
        // Timestamp line
        const timeLine = lines[i + 1];
        const textLines = [];
        let j = i + 2;

        while (j < lines.length && lines[j].trim() !== "") {
          textLines.push(lines[j]);
          j++;
        }

        if (timeLine && textLines.length > 0) {
          const [start, end] = timeLine.split(" --> ");
          const text = textLines.join(" ");

          if (start && end) {
            cues.push(
              new VTTCue(timeToSeconds(start), timeToSeconds(end), text),
            );
          }
        }

        i = j;
      }
    }

    return cues;
  };

  const timeToSeconds = (timeStr: string): number => {
    const parts = timeStr.replace(",", ".").split(":");
    return (
      parseInt(parts[0]) * 3600 + parseInt(parts[1]) * 60 + parseFloat(parts[2])
    );
  };

  return (
    <div className="relative w-full">
      <video
        ref={videoRef}
        className="h-auto w-full rounded-lg bg-black"
        controls
        autoPlay
      />

      {currentSubtitle && (
        <div className="absolute right-0 bottom-8 left-0 px-4 text-center">
          <div className="bg-opacity-75 inline-block rounded bg-black px-2 py-1 text-white">
            {currentSubtitle}
          </div>
        </div>
      )}

      {title && episodeNumber && (
        <div className="bg-opacity-50 absolute top-2 right-2 left-2 rounded bg-black px-2 py-1 text-white">
          <h2 className="truncate text-sm font-medium">{title}</h2>
          <p className="text-xs opacity-90">Episode {episodeNumber}</p>
        </div>
      )}
    </div>
  );
}
