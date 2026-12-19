import { useEffect, useState } from 'react';

export function SilkRevealOverlay() {
  const [phase, setPhase] = useState<'cover' | 'lifting' | 'done'>('cover');

  useEffect(() => {
    // Brief pause on initial paint, then lift the silk drape + attached logo together from bottom to top
    const startTimer = window.setTimeout(() => {
      setPhase('lifting');
    }, 450);

    const endTimer = window.setTimeout(() => {
      setPhase('done');
    }, 2150);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(endTimer);
    };
  }, []);

  if (phase === 'done') return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed top-0 left-0 w-full h-[150vh] z-[100] pointer-events-none will-change-transform transition-transform duration-[1650ms] ease-[cubic-bezier(0.76,0,0.24,1)] ${
        phase === 'lifting' ? '-translate-y-[152vh]' : 'translate-y-0'
      }`}
    >
      {/* Silk drape image attached flush to top and side edges of the viewport */}
      <img
        src={`${import.meta.env.BASE_URL}assets/silk-curtain.png`}
        alt=""
        className="block w-full h-full object-cover object-top drop-shadow-[0_28px_46px_rgba(0,0,0,0.65)] select-none"
      />

      {/* Enlarged Kalamandir logo locked onto the moving silk drape */}
      <div className="absolute top-0 inset-x-0 h-screen flex items-center justify-center px-6">
        <img
          src={`${import.meta.env.BASE_URL}assets/logo.png`}
          alt="Kalamandir — Symbol Of South"
          className="w-72 sm:w-[400px] md:w-[460px] h-auto object-contain drop-shadow-[0_8px_28px_rgba(0,0,0,0.68)] select-none"
        />
      </div>
    </div>
  );
}
