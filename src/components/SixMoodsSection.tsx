import { SIX_MOODS } from '../data/catalog';

interface ArchFraming {
  tx: string;
  ty: string;
  scale: number;
  objectPos: string;
}

const MOOD_FRAMING: Record<string, ArchFraming> = {
  'wedding-edit': { tx: '1%', ty: '14%', scale: 1.05, objectPos: '46% top' },
  'kanchipuram-icons': { tx: '-1%', ty: '12%', scale: 1.05, objectPos: '52% top' },
  'banarasi-heirlooms': { tx: '4%', ty: '15%', scale: 1.1, objectPos: '42% top' },
  'festive-radiance': { tx: '0%', ty: '17%', scale: 1.04, objectPos: '50% top' },
  'zari-signatures': { tx: '-2%', ty: '14%', scale: 1.06, objectPos: '54% top' },
  'bridal-elan': { tx: '5%', ty: '16%', scale: 1.12, objectPos: '38% top' },
};

const ARCH_CLIP_PATH = `
  M 0.50, 0.075
  C 0.44, 0.125, 0.25, 0.185, 0.16, 0.22
  L 0.16, 0.27
  L 0.085, 0.315
  L 0.085, 0.375
  L 0.035, 0.415
  L 0.035, 0.985
  L 0.965, 0.985
  L 0.965, 0.415
  L 0.915, 0.375
  L 0.915, 0.315
  L 0.84, 0.27
  L 0.84, 0.22
  C 0.75, 0.185, 0.56, 0.125, 0.50, 0.075 Z
`;

const ARCH_OUTLINE_PATH = `
  M 120 27
  C 105.6 45, 60 66.6, 38.4 79.2
  L 38.4 97.2
  L 20.4 113.4
  L 20.4 135
  L 8.4 149.4
  L 8.4 354.6
  L 231.6 354.6
  L 231.6 149.4
  L 219.6 135
  L 219.6 113.4
  L 201.6 97.2
  L 201.6 79.2
  C 180 66.6, 134.4 45, 120 27 Z
`;

export function SixMoodsSection() {
  return (
    <section id="six-moods" className="relative bg-white py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="h-[1px] w-6 bg-[#c89b4b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
                The Kala Mandir Archive
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-[1.06]">
              Six Moods.{' '}
              <span className="text-maroon-gold-gradient">Timeless Drapes</span>
            </h2>
          </div>

          <p className="max-w-xs text-sm sm:text-[15px] leading-relaxed text-[#5c514b] lg:text-right">
            Woven by hand, worn for a lifetime. Six silk stories, from quiet
            mornings to festive evenings.
          </p>
        </div>

        {/* Six Gopuram Temple-Arch Windows */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-5 sm:gap-6">
          {SIX_MOODS.map((mood, index) => {
            const clipId = `gopuram-arch-${index}`;
            const framing = MOOD_FRAMING[mood.id] ?? {
              tx: '0%',
              ty: '14%',
              scale: 0.95,
              objectPos: '50% top',
            };

            return (
              <a
                key={mood.id}
                href={mood.targetSection}
                className="group flex flex-col items-center focus:outline-none"
              >
                {/* Finial + Arch Wrapper */}
                <div className="relative w-full aspect-[3/4.5] transition-all duration-500 ease-out group-hover:-translate-y-2.5 group-hover:drop-shadow-[0_18px_28px_rgba(168,123,50,0.22)]">
                  {/* SVG ClipPath Definition */}
                  <svg className="absolute h-0 w-0" aria-hidden="true">
                    <defs>
                      <clipPath id={clipId} clipPathUnits="objectBoundingBox">
                        <path d={ARCH_CLIP_PATH} />
                      </clipPath>
                    </defs>
                  </svg>

                  {/* Clipped Photo Composition */}
                  <div
                    style={{ clipPath: `url(#${clipId})` }}
                    className="absolute inset-0 overflow-hidden bg-[#2b1a14]"
                  >
                    {/* Soft Ambient Backdrop filling the pointed dome seamlessly */}
                    <img
                      src={mood.image}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover object-top scale-125 blur-xl brightness-95"
                    />

                    {/* Crisp Framed Model Layer */}
                    <img
                      src={mood.image}
                      alt={mood.label}
                      style={{
                        objectPosition: framing.objectPos,
                        transformOrigin: 'top center',
                        transform: `translate(${framing.tx}, ${framing.ty}) scale(${framing.scale})`,
                        WebkitMaskImage:
                          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 6%, black 14%, black 100%)',
                        maskImage:
                          'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.6) 6%, black 14%, black 100%)',
                      }}
                      className="relative z-10 h-full w-full object-cover transition-transform duration-700"
                    />
                  </div>

                  {/* Gold Kalasam Finial & Arch Border Overlay */}
                  <svg
                    viewBox="0 0 240 360"
                    className="pointer-events-none relative z-20 w-full h-full overflow-visible"
                    aria-hidden="true"
                  >
                    <defs>
                      <linearGradient id={`gold-stroke-${index}`} x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0%" stopColor="#dfb971" />
                        <stop offset="50%" stopColor="#b98632" />
                        <stop offset="100%" stopColor="#e8cc8f" />
                      </linearGradient>
                    </defs>

                    {/* Temple Kalasam Finial */}
                    <g className="transition-transform duration-500 origin-center group-hover:-translate-y-0.5">
                      <circle cx="120" cy="6" r="2.6" fill="#c89b4b" />
                      <path d="M120 10 L123.5 17 L116.5 17 Z" fill="#c89b4b" />
                      <ellipse cx="120" cy="20" rx="5.5" ry="2.2" fill="#b4832f" />
                      <rect x="118.5" y="22" width="3" height="5.5" fill="#c89b4b" />
                    </g>

                    {/* Gold Arch Outline */}
                    <path
                      d={ARCH_OUTLINE_PATH}
                      fill="none"
                      stroke={`url(#gold-stroke-${index})`}
                      strokeWidth="2.4"
                      className="transition-all duration-300 group-hover:stroke-[3.2]"
                    />
                  </svg>
                </div>

                {/* Label Below */}
                <span className="mt-3 text-center text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2d2420] group-hover:text-[#6e1220] transition-colors leading-snug">
                  {mood.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
