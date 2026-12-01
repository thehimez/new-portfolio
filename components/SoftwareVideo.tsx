"use client";

import { Play } from "lucide-react";
import { useState } from "react";

type SoftwareVideoProps = {
  title: string;
  youtube: string;
};

function getYoutubeId(url: string) {
  return url.split("v=")[1]?.split("&")[0] || url.split("/").pop() || "";
}

export default function SoftwareVideo({ title, youtube }: SoftwareVideoProps) {
  const [playing, setPlaying] = useState(false);
  const videoId = getYoutubeId(youtube);
  const thumbnail = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  const embed = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`;

  return (
    <div className="software-video" aria-label={`${title} demo video`}>
      {!playing && (
        <button
          type="button"
          className="video-poster"
          aria-label={`Play ${title} demo`}
          style={{ backgroundImage: `url(${thumbnail})` }}
          onClick={() => setPlaying(true)}
        >
          <span className="video-overlay" />
          <span className="video-label">{title} Demo</span>
          <span className="video-play">
            <Play size={24} fill="currentColor" />
          </span>
        </button>
      )}

      {playing && (
        <iframe
          className="video-embed"
          src={embed}
          title={`${title} demo`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      )}
    </div>
  );
}
