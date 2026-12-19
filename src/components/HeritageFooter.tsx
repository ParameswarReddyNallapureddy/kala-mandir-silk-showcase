import { ArrowUpRight, MapPin, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { MarqueeTicker } from './MarqueeTicker';

export function HeritageFooter() {
  const { setIsStoreModalOpen } = useStore();

  return (
    <footer id="the-weave" className="bg-[#1b0908] text-[#f5ece2] border-t border-[#c89b4b]/30">
      <MarqueeTicker />

      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 py-16 sm:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Heritage Statement */}
          <div className="lg:col-span-5">
            <img
              src={`${import.meta.env.BASE_URL}assets/logo.png`}
              alt="Kalamandir — Symbol Of South"
              className="h-16 sm:h-20 w-auto object-contain mb-5"
            />
            <div className="inline-flex items-center gap-2.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#dfb971] mb-3">
              <Sparkles className="h-3.5 w-3.5" />
              <span>The Weave · Est. Kanchipuram</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-white leading-snug">
              Three shuttles, pure mulberry silk, and silver-core zari.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#d9ccc1]">
              Every Kala Mandir Kanjivaram is woven in family-run looms across Kanchipuram
              using traditional korvai interlocking—taking 14 to 28 days per drape.
            </p>
            <button
              type="button"
              onClick={() => setIsStoreModalOpen(true)}
              className="mt-6 inline-flex items-center gap-2.5 rounded-full bg-[#6e1220] hover:bg-[#8a192a] border border-[#dfb971]/40 pl-5 pr-1.5 py-1.5 text-sm font-semibold text-white transition cursor-pointer"
            >
              <span>Book a Private Bridal Drape</span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#6e1220]">
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </button>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#dfb971] mb-4">
              Explore Kala Mandir
            </h3>
            <ul className="space-y-2.5 text-sm text-[#e3d7cc]">
              <li><a href="#six-moods" className="hover:text-[#dfb971] transition">Six Moods Archive</a></li>
              <li><a href="#try-the-look" className="hover:text-[#dfb971] transition">Try the Look</a></li>
              <li><a href="#pick-a-silk" className="hover:text-[#dfb971] transition">Pick a Silk</a></li>
              <li><a href="#the-rack" className="hover:text-[#dfb971] transition">The Rack</a></li>
              <li><a href="#muse-film" className="hover:text-[#dfb971] transition">The Muse Film</a></li>
              <li><a href="#muse-reels" className="hover:text-[#dfb971] transition">Muse Reels</a></li>
              <li><a href="#bridal" className="hover:text-[#dfb971] transition">The Bridal Collection</a></li>
            </ul>
          </div>

          {/* Flagships */}
          <div className="lg:col-span-4">
            <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#dfb971] mb-4">
              Flagship Showrooms
            </h3>
            <div className="space-y-4 text-sm text-[#d9ccc1]">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#dfb971] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Kanchipuram Loom House</p>
                  <p className="text-xs text-[#bfaea1]">14 Sannadhi Street, Big Kanchipuram · 10 AM – 8 PM</p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#dfb971] shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-white">Chennai Mylapore Atelier</p>
                  <p className="text-xs text-[#bfaea1]">82 Luz Church Road, Mylapore · 10:30 AM – 8:30 PM</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#9c8c80]">
          <p>© {new Date().getFullYear()} KALA MANDIR · Kanchipuram Silk. Silk Mark Certified Heritage Looms.</p>
          <p className="tracking-[0.18em] uppercase text-[#c89b4b]">Handwoven · Pure Zari · Heirloom</p>
        </div>
      </div>
    </footer>
  );
}
