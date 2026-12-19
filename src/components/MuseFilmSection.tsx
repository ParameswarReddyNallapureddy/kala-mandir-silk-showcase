import { useState, useRef } from 'react';
import { ArrowUpRight, Volume2, VolumeX } from 'lucide-react';
import { MUSE_FILM_LEFT_PHOTOS, MUSE_FILM_RIGHT_PHOTOS } from '../data/catalog';

const MUSE_FILM_YOUTUBE_ID = '3hwGkAnufpc';

export function MuseFilmSection() {
  const [soundOn, setSoundOn] = useState(false);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);

  const disableSubtitles = () => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    ['captions', 'cc'].forEach((mod) => {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: 'unloadModule',
          args: [mod],
        }),
        '*'
      );
    });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: next ? 'unMute' : 'mute',
          args: '',
        }),
        '*'
      );
      disableSubtitles();
    }
  };

  const leftCol = [...MUSE_FILM_LEFT_PHOTOS, ...MUSE_FILM_LEFT_PHOTOS];
  const rightCol = [...MUSE_FILM_RIGHT_PHOTOS, ...MUSE_FILM_RIGHT_PHOTOS];

  return (
    <section
      id="muse-film"
      className="relative bg-white py-20 sm:py-24 overflow-hidden border-t border-[#f0e8df]"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
        {/* Left Scrolling Lifestyle Column */}
        <div className="hidden lg:block lg:col-span-2 relative h-[620px] overflow-hidden">
          <div className="animate-col-up flex flex-col gap-5">
            {leftCol.map((src, idx) => (
              <div
                key={`left-${idx}`}
                className="rounded-2xl overflow-hidden shadow-md border border-[#efe7df]"
              >
                <img
                  src={src}
                  alt="Kala Mandir Muse"
                  className="w-full h-[250px] object-cover object-top"
                />
              </div>
            ))}
          </div>
          {/* Top & Bottom Fade to White */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>

        {/* Center Film Stage */}
        <div className="lg:col-span-8 flex flex-col items-center">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-[1px] w-5 bg-[#c89b4b]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
              The Muse Film
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] text-center leading-tight mb-8">
            Feel the <span className="text-maroon-gold-gradient">drape</span>
          </h2>

          {/* 16:9 Film Container with Gold Corner Brackets */}
          <div className="relative w-full max-w-[740px] p-3">
            {/* Corner Brackets */}
            <span className="pointer-events-none absolute top-0 left-0 h-5 w-5 border-t-2 border-l-2 border-[#c89b4b]" />
            <span className="pointer-events-none absolute top-0 right-0 h-5 w-5 border-t-2 border-r-2 border-[#c89b4b]" />
            <span className="pointer-events-none absolute bottom-0 left-0 h-5 w-5 border-b-2 border-l-2 border-[#c89b4b]" />
            <span className="pointer-events-none absolute bottom-0 right-0 h-5 w-5 border-b-2 border-r-2 border-[#c89b4b]" />

            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-[#e6d6be] bg-[#1e120d] shadow-[0_24px_50px_rgba(32,16,12,0.18)]">
              {/* YouTube Video Playing Without Controls or Subtitles */}
              <iframe
                ref={iframeRef}
                src={`https://www.youtube.com/embed/${MUSE_FILM_YOUTUBE_ID}?autoplay=1&mute=1&loop=1&playlist=${MUSE_FILM_YOUTUBE_ID}&controls=0&cc_load_policy=0&modestbranding=1&rel=0&iv_load_policy=3&disablekb=1&playsinline=1&enablejsapi=1`}
                title="Kala Mandir — Feel the Drape"
                allow="autoplay; encrypted-media; picture-in-picture"
                onLoad={() => {
                  disableSubtitles();
                  window.setTimeout(disableSubtitles, 900);
                  window.setTimeout(disableSubtitles, 2200);
                }}
                className="pointer-events-none absolute inset-0 h-full w-full scale-[1.03] border-0"
              />

              {/* Warm Film Vignette */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#190806]/55 via-transparent to-[#190806]/20" />

              {/* Bottom Center Sound Toggle Pill */}
              <button
                type="button"
                onClick={toggleSound}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 z-10 inline-flex items-center gap-2 rounded-full bg-black/55 hover:bg-black/75 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] uppercase text-[#f6ece0] transition cursor-pointer"
              >
                {soundOn ? (
                  <>
                    <Volume2 className="h-3.5 w-3.5 text-[#dfb971]" />
                    <span>Sound On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="h-3.5 w-3.5 text-[#dfb971]" />
                    <span>Sound Off</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Purchase CTA Below Film */}
          <a
            href="#the-rack"
            className="mt-7 group inline-flex items-center gap-3 rounded-full bg-[#6e1220] hover:bg-[#851627] pl-6 pr-2 py-2 text-[14px] font-semibold text-white transition shadow-[0_14px_30px_rgba(110,18,32,0.28)]"
          >
            <span>Purchase the Collection</span>
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#6e1220] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Right Scrolling Lifestyle Column (Opposite Direction) */}
        <div className="hidden lg:block lg:col-span-2 relative h-[620px] overflow-hidden">
          <div className="animate-col-down flex flex-col gap-5">
            {rightCol.map((src, idx) => (
              <div
                key={`right-${idx}`}
                className="rounded-2xl overflow-hidden shadow-md border border-[#efe7df]"
              >
                <img
                  src={src}
                  alt="Kala Mandir Lifestyle"
                  className="w-full h-[250px] object-cover object-top"
                />
              </div>
            ))}
          </div>
          {/* Top & Bottom Fade to White */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white to-transparent" />
        </div>
      </div>
    </section>
  );
}
