import { useState, useEffect, useRef } from 'react';
import { ArrowUpRight, Heart, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MarqueeTicker } from './MarqueeTicker';

const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'Try the Look', href: '#try-the-look' },
  { label: 'Pick a Silk', href: '#pick-a-silk' },
  { label: 'The Rack', href: '#the-rack' },
  { label: 'The Muse', href: '#muse-film' },
  { label: 'Bridal', href: '#bridal' },
  { label: 'The Weave', href: '#the-weave' },
];

export function HeroSection() {
  const { cartCount, wishlist, setIsBagOpen, setIsWishlistOpen, setIsStoreModalOpen } = useStore();
  const [activeNav, setActiveNav] = useState('#hero');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navVisible, setNavVisible] = useState(true);
  const [scrubProgress, setScrubProgress] = useState(0);
  const [videoReady, setVideoReady] = useState(false);

  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastScrollYRef = useRef(0);
  const targetProgressRef = useRef(0);
  const smoothProgressRef = useRef(0);
  const lastUiUpdateRef = useRef(0);

  // Track scroll progress across the sticky hero walkthrough runway + smart-hide navbar
  useEffect(() => {
    lastScrollYRef.current = window.scrollY;

    const updateTargetFromScroll = () => {
      const currentY = window.scrollY;
      setScrolled(currentY > 40);

      // Smart hide navbar: hide when scrolling down past threshold, reveal immediately on scroll up
      const delta = currentY - lastScrollYRef.current;
      if (currentY <= 80 || mobileOpen) {
        setNavVisible(true);
      } else if (delta > 6 && currentY > 110) {
        setNavVisible(false);
      } else if (delta < -6) {
        setNavVisible(true);
      }
      lastScrollYRef.current = currentY;

      const section = sectionRef.current;
      if (!section) return;

      const rect = section.getBoundingClientRect();
      const scrollableDistance = section.offsetHeight - window.innerHeight;
      if (scrollableDistance <= 0) return;

      const raw = Math.min(1, Math.max(0, -rect.top / scrollableDistance));
      targetProgressRef.current = raw;
    };

    updateTargetFromScroll();
    window.addEventListener('scroll', updateTargetFromScroll, { passive: true });
    window.addEventListener('resize', updateTargetFromScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateTargetFromScroll);
      window.removeEventListener('resize', updateTargetFromScroll);
    };
  }, [mobileOpen]);

  // Frame-by-frame rAF scrubber synced to video duration
  useEffect(() => {
    let rafId = 0;

    const tick = (now: number) => {
      const target = targetProgressRef.current;
      const diff = target - smoothProgressRef.current;

      if (Math.abs(diff) > 0.0004) {
        smoothProgressRef.current += diff * 0.18;
      } else {
        smoothProgressRef.current = target;
      }

      const video = videoRef.current;
      if (video && video.readyState >= 1 && Number.isFinite(video.duration) && video.duration > 0) {
        // Reversed frame-by-frame scrub: starts at the end of the video and walks backward as you scroll down
        const reversed = 1 - smoothProgressRef.current;
        const desiredTime = Math.min(
          Math.max(0.01, reversed * (video.duration - 0.04)),
          video.duration - 0.02
        );

        if (!video.seeking && Math.abs(video.currentTime - desiredTime) > 0.012) {
          video.currentTime = desiredTime;
        }
      }

      // Throttle React state UI progress updates (~30fps)
      if (now - lastUiUpdateRef.current > 32) {
        lastUiUpdateRef.current = now;
        setScrubProgress(smoothProgressRef.current);
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  // Snap final frame cleanly when a seek finishes
  const handleVideoSeeked = () => {
    const video = videoRef.current;
    if (!video || !Number.isFinite(video.duration) || video.duration <= 0) return;
    const reversed = 1 - smoothProgressRef.current;
    const desiredTime = Math.min(
      Math.max(0.01, reversed * (video.duration - 0.04)),
      video.duration - 0.02
    );
    if (Math.abs(video.currentTime - desiredTime) > 0.025) {
      video.currentTime = desiredTime;
    } else if (!videoReady) {
      setVideoReady(true);
    }
  };

  const handleVideoLoadedData = () => {
    const video = videoRef.current;
    if (!video) return;
    video.pause();
    if (Number.isFinite(video.duration) && video.duration > 0) {
      video.currentTime = Math.max(0.01, video.duration - 0.04);
    }
  };

  // Smoothly fade hero overlay copy as the user walks deeper into the showroom
  const copyOpacity = Math.max(0, Math.min(1, 1 - (scrubProgress - 0.08) / 0.35));

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative h-[280vh] w-full bg-[#1b0c09]"
    >
      {/* Floating Glass Pill Smart-Hide Navbar */}
      <header
        className={`fixed left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-[1240px] transition-all duration-300 ease-out ${
          scrolled ? 'top-2.5' : 'top-4'
        } ${
          navVisible
            ? 'translate-y-0 opacity-100'
            : '-translate-y-[140%] opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex items-center justify-between gap-3 rounded-full border border-[#dfb971]/45 bg-[#2a140d]/72 backdrop-blur-xl px-4 sm:px-6 py-2.5 shadow-[0_14px_40px_rgba(0,0,0,0.45)]">
          {/* Brand Logo */}
          <a href="#hero" className="flex items-center shrink-0">
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.png`}
              alt="Kalamandir — Symbol Of South"
              className="h-10 sm:h-11 w-auto object-contain"
            />
          </a>

          {/* Center Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = activeNav === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setActiveNav(link.href)}
                  className={`px-3.5 py-1.5 rounded-full text-[13px] font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-[#dfb971] to-[#c49240] text-[#2a120a] font-semibold shadow-sm'
                      : 'text-[#f8efe6]/85 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label="Open wishlist"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#dfb971] hover:bg-white/15 transition cursor-pointer"
            >
              <Heart className="h-4 w-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#dfb971] px-1 text-[10px] font-bold text-[#2a090d]">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label="Open shopping bag"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:border-[#dfb971] hover:bg-white/15 transition cursor-pointer"
            >
              <ShoppingBag className="h-4 w-4" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#c6184c] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsStoreModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2.5 rounded-full bg-[#7c1222] hover:bg-[#93162a] border border-[#dfb971]/40 pl-4 pr-1.5 py-1.5 text-[13px] font-semibold text-white transition shadow-md cursor-pointer"
            >
              <span>Visit the Store</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#7c1222]">
                <ArrowUpRight className="h-3.5 w-3.5" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
              className="lg:hidden flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileOpen && (
          <div className="mt-2 rounded-2xl border border-[#dfb971]/35 bg-[#2a140d]/95 backdrop-blur-xl p-4 lg:hidden shadow-2xl">
            <div className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => {
                    setActiveNav(link.href);
                    setMobileOpen(false);
                  }}
                  className="rounded-xl px-4 py-2.5 text-sm font-medium text-[#f8efe6] hover:bg-white/10"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setIsStoreModalOpen(true);
                }}
                className="mt-2 flex items-center justify-center gap-2 rounded-full bg-[#7c1222] py-2.5 text-sm font-semibold text-white"
              >
                Visit the Store <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Sticky 100vh Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-between overflow-hidden">
        {/* Real-time Detail Sharpening SVG Filter for Video */}
        <svg className="absolute h-0 w-0" aria-hidden="true">
          <defs>
            <filter id="kala-mandir-video-sharpen" colorInterpolationFilters="sRGB">
              <feConvolveMatrix
                order="3"
                kernelMatrix="0 -0.28 0 -0.28 2.12 -0.28 0 -0.28 0"
                divisor="1"
                preserveAlpha="true"
              />
            </filter>
          </defs>
        </svg>

        {/* Scroll-Scrubbed Reversed & Sharpened Showroom Walkthrough Video */}
        <div className="absolute inset-0">
          <video
            ref={videoRef}
            src={`${import.meta.env.BASE_URL}assets/hero-walkthrough.mp4`}
            poster={`${import.meta.env.BASE_URL}assets/hero-showroom.jpg`}
            muted
            playsInline
            preload="auto"
            onLoadedData={handleVideoLoadedData}
            onSeeked={handleVideoSeeked}
            style={{
              filter: 'url(#kala-mandir-video-sharpen) contrast(1.06) saturate(1.08) brightness(1.02)',
              transform: 'translateZ(0)',
            }}
            className={`h-full w-full object-cover object-center will-change-transform transition-opacity duration-500 ${
              videoReady ? 'opacity-100' : 'opacity-95'
            }`}
          />
          <div
            style={{ opacity: 0.4 + copyOpacity * 0.55 }}
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#190806]/85 via-[#240a08]/45 to-transparent transition-opacity"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#160506]/80 via-transparent to-[#1a0907]/55" />
        </div>

        {/* Main Hero Copy (fades gently as user scrolls through showroom walkthrough) */}
        <div
          style={{
            opacity: copyOpacity,
            transform: `translateY(${(1 - copyOpacity) * -22}px)`,
          }}
          className={`relative z-10 flex-1 flex items-end pb-14 sm:pb-20 pt-36 transition-none ${
            copyOpacity < 0.08 ? 'pointer-events-none' : 'pointer-events-auto'
          }`}
        >
          <div className="mx-auto w-full max-w-[1320px] px-6 sm:px-10">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#dfb971]/45 bg-[#24130d]/70 backdrop-blur-md px-4 py-1.5 mb-5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#dfb971]" />
                <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#f3e2bc]">
                  Kanchipuram · Pure Zari · Handwoven Silk
                </span>
              </div>

              <h1 className="text-5xl sm:text-7xl lg:text-[84px] font-extrabold tracking-tight text-white leading-[0.98] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
                Woven for the Divine.
              </h1>

              <p className="mt-5 max-w-xl text-base sm:text-[18px] leading-relaxed text-[#f7ece1]/90 font-normal">
                Kala Mandir brings the temple looms of Kanchipuram home: Kanjivaram silk in
                heritage colours, bordered in real zari and finished by hand.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#try-the-look"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#6e1220] hover:bg-[#851627] border border-[#dfb971]/50 pl-6 pr-2 py-2 text-[15px] font-semibold text-white transition shadow-[0_10px_28px_rgba(0,0,0,0.4)]"
                >
                  <span>Try the Look</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#6e1220] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>

                <a
                  href="#the-rack"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#fcfaf7] hover:bg-white pl-6 pr-2 py-2 text-[15px] font-semibold text-[#1d1411] transition shadow-[0_10px_28px_rgba(0,0,0,0.3)]"
                >
                  <span>Browse the Rack</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#f3e8da] text-[#6e1220] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Walkthrough Scroll Progress Pill */}
        <div className="pointer-events-none relative z-20 mx-auto w-full max-w-[1320px] px-6 sm:px-10 pb-3 flex justify-end">
          <div className="inline-flex items-center gap-3 rounded-full border border-[#dfb971]/35 bg-[#24130d]/70 backdrop-blur-md px-3.5 py-1.5 text-[11px] font-medium text-[#f5e7d2]">
            <ChevronDown className="h-3.5 w-3.5 text-[#dfb971] animate-bounce" />
            <span className="tracking-[0.14em] uppercase">
              {scrubProgress < 0.04
                ? 'Scroll for showroom tour'
                : scrubProgress > 0.96
                ? 'Showroom tour complete'
                : `Showroom walkthrough · ${Math.round(scrubProgress * 100)}%`}
            </span>
            <span className="h-1 w-14 rounded-full bg-white/20 overflow-hidden">
              <span
                style={{ width: `${Math.round(scrubProgress * 100)}%` }}
                className="block h-full bg-[#dfb971]"
              />
            </span>
          </div>
        </div>

        {/* Bottom Gold Ticker */}
        <div className="relative z-10">
          <MarqueeTicker />
        </div>
      </div>
    </section>
  );
}
