import { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  X,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { MUSE_REELS, RACK_ITEMS, formatINR, type MuseReel } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function MuseReelsSection() {
  const { addToCart } = useStore();
  const [centerIndex, setCenterIndex] = useState(2); // REEL 03 (YouTube video) centered on load
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [fullscreenReel, setFullscreenReel] = useState<MuseReel | null>(null);
  const [modalMuted, setModalMuted] = useState(false);

  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const total = MUSE_REELS.length;
  const activeReel = MUSE_REELS[centerIndex];

  // Control playback of local carousel videos: only active center local video plays when not in modal
  useEffect(() => {
    MUSE_REELS.forEach((reel, idx) => {
      if (reel.youtubeId) return;
      const video = videoRefs.current[reel.id];
      if (!video) return;

      const isCenter = idx === centerIndex;
      if (isCenter && isAutoPlaying && !fullscreenReel) {
        video.play().catch(() => {});
      } else {
        video.pause();
        if (!isCenter && video.currentTime !== 0.4 && video.readyState >= 1) {
          try {
            video.currentTime = Math.min(0.4, (video.duration || 1) * 0.1);
          } catch {
            // ignore seek error prior to load
          }
        }
      }
    });
  }, [centerIndex, isAutoPlaying, fullscreenReel]);

  // Subtle progress pulse when the center card is the YouTube video
  useEffect(() => {
    if (!activeReel?.youtubeId || !isAutoPlaying || fullscreenReel) return;
    setProgress(0);
    const id = window.setInterval(() => {
      setProgress((p) => (p >= 100 ? 0 : p + 0.5));
    }, 150);
    return () => window.clearInterval(id);
  }, [activeReel, isAutoPlaying, fullscreenReel]);

  const goPrev = () => {
    setProgress(0);
    setCenterIndex((i) => (i - 1 + total) % total);
  };

  const goNext = () => {
    setProgress(0);
    setCenterIndex((i) => (i + 1) % total);
  };

  const openFullscreen = (reel: MuseReel) => {
    setModalMuted(false);
    setFullscreenReel(reel);
  };

  const linkedProduct = (reel: MuseReel) =>
    RACK_ITEMS.find((r) => r.id === reel.linkedSareeId) ?? RACK_ITEMS[0];

  return (
    <section
      id="muse-reels"
      className="relative bg-white py-20 sm:py-24 overflow-hidden border-t border-[#f0e8df]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1px] w-6 bg-[#c89b4b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
                The Muse Reels
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-none">
              Silk, <span className="text-maroon-gold-gradient">in motion.</span>
            </h2>
          </div>

          <div className="flex flex-col lg:items-end gap-4">
            <p className="max-w-sm text-xs sm:text-sm leading-relaxed text-[#5c514b] lg:text-right">
              Drapes filmed in real motion. Tap the centre reel to watch full
              screen with sound.
            </p>

            {/* Controls */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] text-[#171210] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsAutoPlaying((p) => !p)}
                aria-label={isAutoPlaying ? 'Pause reel playback' : 'Play reel playback'}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#171210] text-white hover:bg-[#6e1220] transition cursor-pointer"
              >
                {isAutoPlaying ? (
                  <Pause className="h-4 w-4" />
                ) : (
                  <Play className="h-4 w-4 ml-0.5" />
                )}
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next reel"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] text-[#171210] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* 3D Curved Arc Stage — Strictly 5 balanced cards (-2, -1, 0, +1, +2) */}
        <div
          className="relative h-[455px] sm:h-[495px] flex items-center justify-center select-none"
          style={{ perspective: '1300px' }}
        >
          {MUSE_REELS.map((reel, idx) => {
            let offset = idx - centerIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            if (absOffset > 2) return null;

            const isCenter = offset === 0;
            const translateX = offset * 245;
            const translateZ = -absOffset * 95;
            const rotateY = -offset * 16;
            const scale = isCenter ? 1.06 : absOffset === 1 ? 0.9 : 0.78;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.92 : 0.74;
            const zIndex = 30 - absOffset * 5;

            return (
              <div
                key={reel.id}
                onClick={() => {
                  if (isCenter) openFullscreen(reel);
                  else {
                    setProgress(0);
                    setCenterIndex(idx);
                  }
                }}
                style={{
                  transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                className="absolute w-[220px] sm:w-[242px] aspect-[9/16] rounded-2xl overflow-hidden bg-[#1e120d] shadow-[0_24px_48px_rgba(23,12,8,0.28)] transition-all duration-500 ease-out cursor-pointer group"
              >
                {reel.youtubeId ? (
                  <>
                    <img
                      src={`https://i.ytimg.com/vi/${reel.youtubeId}/maxresdefault.jpg`}
                      onError={(e) => {
                        e.currentTarget.src = `https://i.ytimg.com/vi/${reel.youtubeId}/mqdefault.jpg`;
                      }}
                      alt={reel.title}
                      className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                    {isCenter && isAutoPlaying && !fullscreenReel && (
                      <iframe
                        src={`https://www.youtube.com/embed/${reel.youtubeId}?autoplay=1&mute=1&loop=1&playlist=${reel.youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1`}
                        title={reel.title}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[322%] h-[102%] max-w-none border-0"
                      />
                    )}
                  </>
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[reel.id] = el;
                    }}
                    src={reel.videoUrl}
                    muted
                    playsInline
                    preload="metadata"
                    onLoadedMetadata={(e) => {
                      const dur = e.currentTarget.duration;
                      if (!isCenter && Number.isFinite(dur) && dur > 0.5) {
                        e.currentTarget.currentTime = Math.min(0.4, dur * 0.1);
                      }
                    }}
                    onTimeUpdate={(e) => {
                      if (!isCenter) return;
                      const dur = e.currentTarget.duration;
                      if (dur > 0) {
                        setProgress((e.currentTarget.currentTime / dur) * 100);
                      }
                    }}
                    onEnded={() => {
                      if (isCenter && isAutoPlaying) {
                        goNext();
                      }
                    }}
                    className="absolute inset-0 h-full w-full object-cover object-center scale-[1.02] transition-transform duration-700 group-hover:scale-105"
                  />
                )}

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/30" />

                {/* Center Play / Expand Button */}
                {isCenter && (
                  <div
                    className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
                      isAutoPlaying
                        ? 'opacity-0 group-hover:opacity-100'
                        : 'opacity-100'
                    }`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#f7efe4]/90 text-[#171210] shadow-xl transition-transform group-hover:scale-110">
                      <Play className="h-5 w-5 fill-current ml-0.5" />
                    </div>
                  </div>
                )}

                {/* Bottom Info */}
                <div className="pointer-events-none absolute bottom-3.5 inset-x-4 text-white">
                  <p className="text-[9px] font-semibold tracking-[0.18em] uppercase text-[#e6c17a]">
                    {reel.fabric}
                  </p>
                  <h3 className="mt-0.5 text-lg font-bold leading-tight">{reel.title}</h3>
                  <p className="text-[11px] text-white/75 mt-0.5">{reel.location}</p>

                  {/* Gold Progress Bar on center reel */}
                  {isCenter && (
                    <div className="mt-2.5 h-[2.5px] w-full rounded-full bg-white/25 overflow-hidden">
                      <div
                        style={{ width: `${progress}%` }}
                        className="h-full bg-[#dfb971] transition-all duration-100"
                      />
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Reel Modal */}
      {fullscreenReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={() => setFullscreenReel(null)}
            aria-label="Close reel"
            className="absolute top-6 right-6 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/25 transition cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {fullscreenReel.youtubeId ? (
            <div className="relative w-full max-w-3xl rounded-3xl overflow-hidden bg-[#170b08] border border-[#dfb971]/40 shadow-2xl">
              <div className="aspect-video w-full bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${fullscreenReel.youtubeId}?autoplay=1&mute=${modalMuted ? 1 : 0}&controls=1&rel=0&playsinline=1`}
                  title={fullscreenReel.title}
                  allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                  allowFullScreen
                  className="h-full w-full border-0"
                />
              </div>

              <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-white">
                <div>
                  <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#dfb971]">
                    {fullscreenReel.fabric} · {fullscreenReel.location}
                  </p>
                  <h3 className="mt-1 text-xl font-bold">{fullscreenReel.title}</h3>
                  <p className="mt-1 text-xs text-white/75">{fullscreenReel.caption}</p>
                </div>

                {(() => {
                  const product = linkedProduct(fullscreenReel);
                  return (
                    <div className="flex items-center justify-between gap-3 rounded-2xl bg-white/10 border border-white/15 p-3 shrink-0">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={product.frontImage}
                          alt={product.name}
                          className="h-12 w-10 rounded-lg bg-white object-contain p-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate max-w-[160px]">
                            {product.name}
                          </p>
                          <p className="text-xs text-[#dfb971] font-bold">
                            {formatINR(product.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.frontImage,
                            category: 'SAREE',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#6e1220] hover:bg-[#8a192a] px-3.5 py-2 text-xs font-semibold text-white shrink-0 cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Shop</span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          ) : (
            <div className="relative w-full max-w-[390px] aspect-[9/16] max-h-[88vh] rounded-3xl overflow-hidden bg-[#170b08] border border-[#dfb971]/40 shadow-2xl">
              <video
                key={fullscreenReel.id}
                src={fullscreenReel.videoUrl}
                autoPlay
                loop
                playsInline
                muted={modalMuted}
                onClick={(e) => {
                  if (e.currentTarget.paused) e.currentTarget.play();
                  else e.currentTarget.pause();
                }}
                className="h-full w-full object-cover object-center cursor-pointer"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/45" />

              <div className="absolute top-5 inset-x-5 flex items-center justify-between text-xs font-semibold tracking-[0.16em] uppercase text-white">
                <span>{fullscreenReel.location}</span>
                <button
                  type="button"
                  onClick={() => setModalMuted((m) => !m)}
                  aria-label={modalMuted ? 'Unmute reel' : 'Mute reel'}
                  className="flex h-7 w-7 items-center justify-center rounded-full bg-black/50 border border-white/25 text-white hover:bg-black/75 transition cursor-pointer"
                >
                  {modalMuted ? (
                    <VolumeX className="h-3.5 w-3.5" />
                  ) : (
                    <Volume2 className="h-3.5 w-3.5 text-[#dfb971]" />
                  )}
                </button>
              </div>

              <div className="absolute bottom-6 inset-x-5 text-white">
                <p className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#dfb971]">
                  {fullscreenReel.fabric}
                </p>
                <h3 className="mt-1 text-2xl font-bold">{fullscreenReel.title}</h3>
                <p className="mt-1.5 text-xs text-white/80 leading-relaxed">
                  {fullscreenReel.caption}
                </p>

                {/* Linked Product Quick Shop */}
                {(() => {
                  const product = linkedProduct(fullscreenReel);
                  return (
                    <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl bg-white/12 backdrop-blur-md border border-white/20 p-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={product.frontImage}
                          alt={product.name}
                          className="h-12 w-10 rounded-lg bg-white object-contain p-0.5 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold truncate">{product.name}</p>
                          <p className="text-xs text-[#dfb971] font-bold">
                            {formatINR(product.price)}
                          </p>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          addToCart({
                            id: product.id,
                            name: product.name,
                            price: product.price,
                            image: product.frontImage,
                            category: 'SAREE',
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#6e1220] hover:bg-[#8a192a] px-3.5 py-2 text-xs font-semibold text-white shrink-0 cursor-pointer"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" />
                        <span>Shop</span>
                      </button>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
