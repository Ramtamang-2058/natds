import { Play } from "lucide-react";
import { useState } from "react";
import type { MediaSlotProps } from "@/types";

export interface ExtendedMediaSlotProps extends MediaSlotProps {
  priority?: boolean;
  aspect?: "portrait" | "landscape" | "auto";
  duration?: string;
  title?: string;
  width?: number;
  height?: number;
}

export function MediaSlot(props: ExtendedMediaSlotProps) {
  const {
    src,
    alt = "",
    poster,
    className = "",
    placeholderLabel,
    priority = false,
    aspect = "auto",
    duration,
    title,
    width,
    height,
  } = props;
  const [failed, setFailed] = useState(false);
  const [playingVideo, setPlayingVideo] = useState(false);

  if (failed || !src) {
    return (
      <figure
        className={`relative flex items-center justify-center overflow-hidden border border-line bg-mist p-4 text-center ${className}`}
        aria-hidden="true"
      >
        {placeholderLabel && <span className="label">Photo goes here: {placeholderLabel}</span>}
      </figure>
    );
  }

  const imageFit = aspect === "portrait" ? "object-cover object-top" : "object-cover";

  if (poster) {
    return (
      <div className={`relative overflow-hidden bg-night ${className}`}>
        {playingVideo ? (
          <video
            className={`h-full w-full bg-night ${aspect === "portrait" ? "object-contain" : "object-cover"}`}
            src={src}
            poster={poster}
            controls
            autoPlay
            playsInline
            preload="metadata"
            aria-label={title || alt || "Video"}
            onError={() => setFailed(true)}
          />
        ) : (
          <>
            <img
              className={`h-full w-full ${imageFit}`}
              src={poster}
              alt={alt || title || "Video preview"}
              width={width}
              height={height}
              loading={priority ? "eager" : "lazy"}
              fetchPriority={priority ? "high" : undefined}
              decoding="async"
              onError={() => setFailed(true)}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-night/70 via-night/10 to-transparent"
            />
            <button
              type="button"
              onClick={() => setPlayingVideo(true)}
              aria-label={`Play video: ${title || alt || "clip"}`}
              className="group absolute inset-0 flex h-full w-full cursor-pointer items-center justify-center focus-visible:outline-offset-[-4px]"
            >
              <span className="flex h-13 w-13 items-center justify-center rounded-full border border-snow/80 bg-night/80 text-snow transition-[transform,background-color,border-color] duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-105 group-hover:border-crimson group-hover:bg-crimson group-active:scale-95">
                <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              {duration && (
                <span className="num absolute bottom-3 right-3 rounded-[3px] bg-night/85 px-2 py-0.5 text-[0.75rem] text-snow">
                  {duration}
                </span>
              )}
            </button>
          </>
        )}
      </div>
    );
  }

  return (
    <img
      className={`${imageFit} ${className}`}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding="async"
      onError={() => setFailed(true)}
    />
  );
}
