import { useRef, useState } from "react";
import {
  ArrowUpRight,
  Film,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  CAMPAIGN_HERO_VIDEO,
  CAMPAIGN_REELS,
  type CampaignReelData,
  type CategoryKey,
} from "../data/catalog";
import { EditorialReveal } from "./LuxuryMotion";

interface CampaignFilmSectionProps {
  onSelectCategory: (category: CategoryKey) => void;
}

const LOCAL_REEL_VIDEOS = ["/videos/video_2.mp4", "/videos/video_3.mp4"];
const LOCAL_REEL_POSTERS = ["/images/model-look-2.jpg", "/images/model-look-1.jpg"];

function ReelCard({
  reel,
  videoSrc,
  posterSrc,
  onSelectCategory,
}: {
  reel: CampaignReelData;
  videoSrc?: string;
  posterSrc?: string;
  onSelectCategory: (category: CategoryKey) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setIsPlaying(true);
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const activeSrc = videoSrc || reel.primarySrc;
  const activePoster = posterSrc || reel.poster;

  return (
    <div
      onClick={togglePlay}
      className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#07281F] border border-[#D4AF37]/40 shadow-2xl shadow-black/35 cursor-pointer"
    >
      <video
        ref={videoRef}
        src={activeSrc}
        poster={activePoster}
        loop
        muted={isMuted}
        playsInline
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      >
        <source src={activeSrc} type="video/mp4" />
        <source src={reel.fallbackSrc} type="video/mp4" />
      </video>

      {/* Atmospheric vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07281F]/90 via-transparent to-[#07281F]/40"
      />

      {/* Top Controls Bar */}
      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded-full bg-[#07281F]/75 backdrop-blur-md border border-[#D4AF37]/45 text-[#E7CB6B] text-[10px] uppercase tracking-[0.14em] font-semibold">
          {reel.durationLabel}
        </span>

        <button
          type="button"
          onClick={toggleMute}
          aria-label={isMuted ? "Unmute reel" : "Mute reel"}
          className="w-8 h-8 rounded-full bg-[#07281F]/80 backdrop-blur-md border border-[#D4AF37]/45 text-[#FAF7F2] hover:bg-[#D4AF37] hover:text-[#0B3B2E] flex items-center justify-center transition-colors cursor-pointer"
        >
          {isMuted ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {/* Centered Play/Pause Indicator */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
          isPlaying ? "opacity-0 group-hover:opacity-100" : "opacity-100"
        }`}
      >
        <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#FAF7F2]/18 backdrop-blur-md border border-[#D4AF37]/75 flex items-center justify-center text-[#FAF7F2] shadow-lg transition-transform duration-300 group-hover:scale-110">
          {isPlaying ? (
            <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
          ) : (
            <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
          )}
        </div>
      </div>

      {/* Bottom Reel Caption & Link */}
      <div className="absolute bottom-0 inset-x-0 p-3.5 sm:p-5 text-[#FAF7F2]">
        <h3 className="font-serif text-lg sm:text-[22px] leading-snug text-[#FAF7F2] font-medium">
          {reel.title}
        </h3>
        <p className="text-[11px] leading-relaxed text-[#FAF7F2]/75 mt-1 line-clamp-2 font-light">
          {reel.subtitle}
        </p>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSelectCategory(reel.category);
          }}
          className="mt-2.5 sm:mt-3 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.16em] text-[#E7CB6B] hover:text-[#FAF7F2] font-semibold transition-colors cursor-pointer"
        >
          <span>Shop Featured Pieces</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export function CampaignFilmSection({
  onSelectCategory,
}: CampaignFilmSectionProps) {
  const heroVideoRef = useRef<HTMLVideoElement>(null);
  const [heroPlaying, setHeroPlaying] = useState(false);
  const [heroMuted, setHeroMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  const toggleHeroPlay = () => {
    const v = heroVideoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setHeroPlaying(true);
    } else {
      v.pause();
      setHeroPlaying(false);
    }
  };

  const toggleHeroMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const v = heroVideoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setHeroMuted(v.muted);
  };

  const handleTimeUpdate = () => {
    const v = heroVideoRef.current;
    if (!v || !v.duration) return;
    setProgress((v.currentTime / v.duration) * 100);
  };

  return (
    <section
      id="campaign"
      className="relative w-full py-20 sm:py-28 bg-[#0B3B2E] text-[#FAF7F2] overflow-x-clip border-y border-[#D4AF37]/30"
    >
      {/* Subtle heritage radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[#5C1A24]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-[#D4AF37]/10 blur-3xl"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#E7CB6B] font-semibold mb-3">
              <Film className="w-3.5 h-3.5" />
              <span>Atelier Cinema</span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#FAF7F2] font-medium">
              Campaign <span className="italic text-[#E7CB6B]">Films</span> &amp;
              Bridal Reels
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#FAF7F2]/75 max-w-md font-light">
            Step inside our karigar ateliers and bridal dressing suites. Tap any
            film to experience movement, sparkle, and drape in natural light.
          </p>
        </EditorialReveal>

        {/* Grid: Wide 16:9 Hero Film + Two 9:16 Vertical Reels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* 16:9 Hero Video Card (Unobstructed Video + Editorial Panel Below) */}
          <EditorialReveal className="lg:col-span-7 xl:col-span-8">
            <div className="rounded-2xl overflow-hidden bg-[#07281F] border border-[#D4AF37]/45 shadow-2xl shadow-black/40">
              {/* Pure 16:9 Video Frame */}
              <div
                onClick={toggleHeroPlay}
                className="group relative aspect-video w-full overflow-hidden bg-black cursor-pointer"
              >
                <video
                  ref={heroVideoRef}
                  src="/videos/video_1.mp4"
                  poster="/images/hero-model.jpg"
                  autoPlay
                  loop
                  muted={heroMuted}
                  playsInline
                  preload="metadata"
                  onPlay={() => setHeroPlaying(true)}
                  onPause={() => setHeroPlaying(false)}
                  onTimeUpdate={handleTimeUpdate}
                  className="w-full h-full object-cover"
                >
                  <source src="/videos/video_1.mp4" type="video/mp4" />
                </video>

                {/* Mute Toggle in Top-Right Corner */}
                <button
                  type="button"
                  onClick={toggleHeroMute}
                  aria-label={heroMuted ? "Unmute film" : "Mute film"}
                  className="absolute top-3.5 right-3.5 sm:top-4 sm:right-4 z-10 w-9 h-9 rounded-full bg-[#07281F]/80 backdrop-blur-md border border-[#D4AF37]/45 text-[#FAF7F2] hover:bg-[#D4AF37] hover:text-[#0B3B2E] flex items-center justify-center transition-colors cursor-pointer"
                >
                  {heroMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>

                {/* Center Play/Pause Button */}
                <div
                  className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                    heroPlaying
                      ? "opacity-0 group-hover:opacity-100"
                      : "opacity-100"
                  }`}
                >
                  <div className="w-14 h-14 sm:w-18 sm:h-18 rounded-full bg-[#D4AF37]/92 text-[#0B3B2E] flex items-center justify-center shadow-2xl shadow-black/40 border-2 border-[#FAF7F2]/60 transition-transform duration-300 group-hover:scale-105">
                    {heroPlaying ? (
                      <Pause className="w-6 h-6 sm:w-7 sm:h-7 fill-current" />
                    ) : (
                      <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-current ml-0.5" />
                    )}
                  </div>
                </div>
              </div>

              {/* Editorial Caption & Controls Panel Below Video */}
              <div className="p-5 sm:p-7 bg-gradient-to-b from-[#082E23] to-[#07281F] border-t border-[#D4AF37]/30">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-xl">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#5C1A24]/90 border border-[#D4AF37]/45 text-[#E7CB6B] text-[10px] uppercase tracking-[0.2em] font-semibold mb-3">
                      16:9 Flagship Film
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl md:text-3xl text-[#FAF7F2] font-medium leading-tight">
                      {CAMPAIGN_HERO_VIDEO.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#FAF7F2]/75 font-light leading-relaxed">
                      {CAMPAIGN_HERO_VIDEO.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={toggleHeroPlay}
                    className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-[#FAF7F2]/10 hover:bg-[#D4AF37] border border-[#D4AF37]/55 text-[#E7CB6B] hover:text-[#0B3B2E] text-[11px] uppercase tracking-[0.16em] font-semibold transition-colors cursor-pointer"
                  >
                    {heroPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause Film</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        <span>Play Film</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Minimal gold progress indicator */}
                <div className="mt-5 w-full h-[2px] bg-[#FAF7F2]/20 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#D4AF37] transition-all duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Companion craft caption */}
            <div className="mt-5 grid grid-cols-3 gap-4 border-t border-[#D4AF37]/25 pt-5 text-[#FAF7F2]">
              <div>
                <p className="font-serif text-xl sm:text-2xl text-[#E7CB6B]">420+ hrs</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/65 mt-0.5">
                  Hand-Setting Per Haar
                </p>
              </div>
              <div className="border-l border-[#D4AF37]/20 pl-3 sm:pl-4">
                <p className="font-serif text-xl sm:text-2xl text-[#E7CB6B]">Jaipur</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/65 mt-0.5">
                  Royal Meenakari Guild
                </p>
              </div>
              <div className="border-l border-[#D4AF37]/20 pl-3 sm:pl-4">
                <p className="font-serif text-xl sm:text-2xl text-[#E7CB6B]">Syndicate</p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#FAF7F2]/65 mt-0.5">
                  Uncut Polki Clarity
                </p>
              </div>
            </div>
          </EditorialReveal>

          {/* Two 9:16 Vertical Reels */}
          <div className="lg:col-span-5 xl:col-span-4 grid grid-cols-2 gap-4 sm:gap-5">
            {CAMPAIGN_REELS.map((reel, idx) => (
              <EditorialReveal key={reel.id} delay={0.12 + idx * 0.12}>
                <ReelCard
                  reel={reel}
                  videoSrc={LOCAL_REEL_VIDEOS[idx]}
                  posterSrc={LOCAL_REEL_POSTERS[idx]}
                  onSelectCategory={onSelectCategory}
                />
              </EditorialReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
