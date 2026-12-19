import React, { useState, useRef } from 'react';
import { ArrowLeft, ArrowRight, Heart, Plus, ShoppingCart, Check } from 'lucide-react';
import { STYLED_LOOKS, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function TryTheLookSection() {
  const { addToCart, addManyToCart, toggleWishlist, isWishlisted, setIsBagOpen } = useStore();
  const [activeIndex, setActiveIndex] = useState(1); // Start with Ivory Crimson featured
  const dragStartX = useRef<number | null>(null);

  const currentLook = STYLED_LOOKS[activeIndex];
  const totalLooks = STYLED_LOOKS.length;

  const rawTotal = currentLook.pieces.reduce((sum, p) => sum + p.price, 0);
  const bundlePrice = Math.round(rawTotal * 0.9);

  const goPrev = () => setActiveIndex((i) => (i - 1 + totalLooks) % totalLooks);
  const goNext = () => setActiveIndex((i) => (i + 1) % totalLooks);

  const handlePointerDown = (e: React.PointerEvent) => {
    dragStartX.current = e.clientX;
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (dragStartX.current === null) return;
    const dx = e.clientX - dragStartX.current;
    dragStartX.current = null;
    if (Math.abs(dx) > 45) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  const handleWheel = (e: React.WheelEvent) => {
    if (Math.abs(e.deltaX) > 25) {
      if (e.deltaX > 0) goNext();
      else goPrev();
    }
  };

  const handleAddFullLook = () => {
    const discountedItems = currentLook.pieces.map((p) => ({
      id: `${p.id}-bundle`,
      name: `${p.name} (Look Bundle)`,
      price: Math.round(p.price * 0.9),
      image: p.image,
      category: p.category,
    }));
    addManyToCart(
      discountedItems,
      `Added all ${currentLook.pieces.length} pieces of "${currentLook.title}" (10% off)`
    );
    setIsBagOpen(true);
  };

  return (
    <section id="try-the-look" className="relative bg-white border-t border-[#efe7df] overflow-hidden">
      <div className="mx-auto max-w-[1440px] grid grid-cols-1 lg:grid-cols-12 min-h-[760px]">
        {/* Left Stage: Model Carousel */}
        <div className="lg:col-span-8 relative flex flex-col justify-between px-6 sm:px-10 pt-14 pb-8 select-none">
          {/* Header */}
          <div className="relative z-20">
            <div className="flex items-center gap-3 mb-2">
              <span className="h-[1px] w-6 bg-[#c89b4b]" />
              <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
                Styled Head to Toe
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-none">
              Try the <span className="text-[#6e1220]">Look.</span>
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-[#5c514b]">
              Six looks, styled head to toe. Tap a look or drag to inspect the pieces.
            </p>
          </div>

          {/* Interactive Stage */}
          <div
            onPointerDown={handlePointerDown}
            onPointerUp={handlePointerUp}
            onWheel={handleWheel}
            className="relative flex-1 flex items-center justify-center min-h-[440px] sm:min-h-[510px] cursor-grab active:cursor-grabbing my-2"
          >
            {STYLED_LOOKS.map((look, idx) => {
              let offset = idx - activeIndex;
              if (offset > totalLooks / 2) offset -= totalLooks;
              if (offset < -totalLooks / 2) offset += totalLooks;

              const absOffset = Math.abs(offset);
              const isVisible = absOffset <= 2;
              if (!isVisible) return null;

              const isCenter = offset === 0;
              const translateX = offset * 215;
              const scale = isCenter ? 1.04 : absOffset === 1 ? 0.78 : 0.6;
              const blur = isCenter ? 0 : absOffset === 1 ? 1.5 : 4;
              const opacity = isCenter ? 1 : absOffset === 1 ? 0.82 : 0.42;
              const zIndex = isCenter ? 30 : 20 - absOffset;

              return (
                <button
                  key={look.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  style={{
                    transform: `translateX(${translateX}px) scale(${scale})`,
                    filter: `blur(${blur}px)`,
                    opacity,
                    zIndex,
                  }}
                  className="absolute transition-all duration-500 ease-out focus:outline-none cursor-pointer"
                  aria-label={`Select ${look.title}`}
                >
                  <img
                    src={look.modelImage}
                    alt={look.title}
                    draggable={false}
                    className="h-[380px] sm:h-[470px] w-auto object-contain drop-shadow-[0_24px_30px_rgba(32,16,12,0.12)]"
                  />
                </button>
              );
            })}
          </div>

          {/* Bottom Controls */}
          <div className="relative z-20 flex items-center justify-between gap-4 pt-2 border-t border-[#f3ece4]">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous look"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2d6ca] text-[#2a1f1a] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>

              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-1">
                  {STYLED_LOOKS.map((l, idx) => (
                    <button
                      key={l.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      aria-label={`Go to look ${idx + 1}`}
                      className={`h-[2px] transition-all cursor-pointer ${
                        idx === activeIndex ? 'w-8 bg-[#6e1220]' : 'w-4 bg-[#dfd5cb]'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-[11px] font-medium text-[#6c5f58]">
                  {activeIndex + 1} of {totalLooks} · {currentLook.title}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="hidden sm:inline text-[11px] text-[#8a7c74]">
                • Scroll or drag
              </span>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next look"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-[#e2d6ca] text-[#2a1f1a] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Panel: In This Look */}
        <aside className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#efe7df] bg-[#fdfcfa] flex flex-col justify-between p-6 sm:p-8">
          <div>
            <div className="flex items-center justify-between pb-4 border-b border-[#efe7df]">
              <h3 className="text-[15px] font-semibold text-[#171210]">In this look</h3>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-[#c89b4b]">
                {currentLook.pieces.length} Pieces
              </span>
            </div>

            <div className="divide-y divide-[#f1eae2] mt-1">
              {currentLook.pieces.map((piece, idx) => {
                const liked = isWishlisted(piece.id);
                return (
                  <div
                    key={piece.id}
                    className="flex items-center justify-between gap-3 py-3 group"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="relative h-14 w-12 shrink-0 rounded-lg border border-[#ece3d9] bg-white p-1 flex items-center justify-center overflow-hidden">
                        <span className="absolute top-0.5 right-1 text-[9px] font-semibold text-[#b3a59b]">
                          {idx + 1}
                        </span>
                        <img
                          src={piece.image}
                          alt={piece.name}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#8a7c74]">
                          KALA MANDIR · {piece.category}
                        </p>
                        <p className="text-[13px] font-medium text-[#171210] leading-snug truncate">
                          {piece.name}
                        </p>
                        <p className="text-[12px] font-semibold text-[#3f332e] mt-0.5">
                          {formatINR(piece.price)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          toggleWishlist({
                            id: piece.id,
                            name: piece.name,
                            price: piece.price,
                            image: piece.image,
                            category: piece.category,
                          })
                        }
                        aria-label={`Save ${piece.name}`}
                        className={`flex h-7 w-7 items-center justify-center rounded-full transition cursor-pointer ${
                          liked
                            ? 'text-[#c6184c] bg-[#fdecef]'
                            : 'text-[#8a7c74] hover:text-[#6e1220] hover:bg-[#f5eee6]'
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${liked ? 'fill-current' : ''}`} />
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          addToCart({
                            id: piece.id,
                            name: piece.name,
                            price: piece.price,
                            image: piece.image,
                            category: piece.category,
                          })
                        }
                        aria-label={`Add ${piece.name} to bag`}
                        className="flex h-7 w-7 items-center justify-center rounded-full text-[#3d302a] hover:bg-[#6e1220] hover:text-white transition cursor-pointer"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bundle Footer */}
          <div className="pt-5 mt-4 border-t border-[#efe7df]">
            <div className="flex items-end justify-between mb-4">
              <div>
                <p className="text-[13px] font-semibold text-[#171210]">Complete the look</p>
                <p className="text-[11px] text-[#7a6b63]">
                  Bundle all {currentLook.pieces.length} pieces · save 10%
                </p>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#9b8d85] line-through mr-2">
                  {formatINR(rawTotal)}
                </span>
                <span className="text-xl font-bold text-[#171210]">
                  {formatINR(bundlePrice)}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handleAddFullLook}
                className="flex-1 inline-flex items-center justify-between rounded-full bg-[#6e1220] hover:bg-[#851627] pl-5 pr-2 py-2 text-sm font-semibold text-white transition shadow-md cursor-pointer"
              >
                <span>Add full look to bag</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#6e1220]">
                  <ShoppingCart className="h-4 w-4" />
                </span>
              </button>

              <button
                type="button"
                onClick={() =>
                  toggleWishlist({
                    id: `look-${currentLook.id}`,
                    name: `${currentLook.title} Full Look`,
                    price: bundlePrice,
                    image: currentLook.modelImage,
                    category: 'FULL LOOK',
                  })
                }
                aria-label="Save full look"
                className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition cursor-pointer ${
                  isWishlisted(`look-${currentLook.id}`)
                    ? 'border-[#c6184c] bg-[#fdecef] text-[#c6184c]'
                    : 'border-[#dfd5cb] bg-white text-[#2a1f1a] hover:border-[#6e1220]'
                }`}
              >
                {isWishlisted(`look-${currentLook.id}`) ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <Heart className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
