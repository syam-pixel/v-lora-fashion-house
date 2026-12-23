import { Pause, Play } from "lucide-react";
import { useRef, useState } from "react";

import poster from "@/assets/hero-poster.jpg";
import loop from "@/assets/velora-campaign-loop.mp4.asset.json";

/** Campaign clip for the homepage hero: silent loop over its own first frame. */
export function HeroMedia() {
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);

  return (
    <>
      <img
        src={poster}
        alt="Model laughing in a coral blazer, yellow knit and lavender trousers"
        fetchPriority="high"
        width={720}
        height={1280}
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%]"
      />
      <video
        ref={video}
        src={loop.url}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        aria-hidden
        tabIndex={-1}
        className="absolute inset-0 h-full w-full object-cover object-[50%_20%] motion-reduce:hidden"
      />
      <button
        type="button"
        aria-label={paused ? "Play campaign video" : "Pause campaign video"}
        onClick={() => {
          const el = video.current;
          if (!el) return;
          if (el.paused) {
            void el.play();
            setPaused(false);
          } else {
            el.pause();
            setPaused(true);
          }
        }}
        className="absolute bottom-5 right-5 grid size-11 place-items-center rounded-full bg-cream text-charcoal shadow-soft transition-colors hover:bg-sun focus-visible:outline-hidden focus-visible:ring-3 focus-visible:ring-ring motion-reduce:hidden md:bottom-8 md:right-8"
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
      </button>
    </>
  );
}
