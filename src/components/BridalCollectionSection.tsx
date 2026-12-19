import { useState } from 'react';
import { ArrowLeft, ArrowRight, Heart } from 'lucide-react';
import { BRIDAL_COLLECTION, formatINR } from '../data/catalog';
import { useStore } from '../context/StoreContext';

export function BridalCollectionSection() {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [centerIndex, setCenterIndex] = useState(3); // Manjal Kalyanam Pattu featured in center

  const total = BRIDAL_COLLECTION.length;
  const activeSaree = BRIDAL_COLLECTION[centerIndex];
  const liked = isWishlisted(activeSaree.id);

  const goPrev = () => setCenterIndex((i) => (i - 1 + total) % total);
  const goNext = () => setCenterIndex((i) => (i + 1) % total);

  return (
    <section
      id="bridal"
      className="relative bg-white py-20 sm:py-24 overflow-hidden border-t border-[#f0e8df]"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Centered Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-2">
            <span className="h-[1px] w-6 bg-[#c89b4b]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
              For the Muhurtham and Every Vow After
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-none">
            The Bridal <span className="text-[#6e1220]">Collection</span>
          </h2>
        </div>

        {/* Curved Arch Carousel */}
        <div className="relative h-[400px] sm:h-[440px] flex items-center justify-center select-none">
          {BRIDAL_COLLECTION.map((saree, idx) => {
            let offset = idx - centerIndex;
            if (offset > total / 2) offset -= total;
            if (offset < -total / 2) offset += total;

            const absOffset = Math.abs(offset);
            if (absOffset > 3) return null;

            const isCenter = offset === 0;
            const translateX = offset * 220;
            const translateY = Math.pow(absOffset, 2) * 14;
            const rotate = offset * 8;
            const scale = isCenter ? 1 : absOffset === 1 ? 0.88 : absOffset === 2 ? 0.77 : 0.67;
            const opacity = isCenter ? 1 : absOffset === 1 ? 0.82 : absOffset === 2 ? 0.6 : 0.42;
            const zIndex = 30 - absOffset * 5;

            return (
              <button
                key={saree.id}
                type="button"
                onClick={() => setCenterIndex(idx)}
                style={{
                  transform: `translateX(${translateX}px) translateY(${translateY}px) rotate(${rotate}deg) scale(${scale})`,
                  opacity,
                  zIndex,
                }}
                aria-label={`Select ${saree.name}`}
                className={`absolute w-[245px] sm:w-[275px] h-[365px] sm:h-[405px] rounded-t-[140px] rounded-b-xl overflow-hidden transition-all duration-500 ease-out cursor-pointer focus:outline-none ${
                  isCenter
                    ? 'ring-2 ring-[#dfb971] shadow-[0_24px_45px_rgba(32,16,12,0.22)]'
                    : 'shadow-lg'
                }`}
              >
                <img
                  src={saree.image}
                  alt={saree.name}
                  className="h-full w-full object-cover object-top"
                />
                {!isCenter && (
                  <div className="absolute inset-0 bg-[#f6efe7]/25" />
                )}

                {/* Discount Tag */}
                {saree.discountTag && (
                  <span className="absolute top-16 right-4 rounded-md bg-[#6e1220] px-2 py-0.5 text-[10px] font-bold text-white shadow">
                    {saree.discountTag}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Center Info & Controls Below */}
        <div className="mt-6 text-center">
          <h3 className="text-2xl sm:text-[26px] font-bold tracking-tight text-[#171210]">
            {activeSaree.name}
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] text-[#6c5f58]">
            {activeSaree.fabricNote}
          </p>
          <div className="mt-1.5 flex items-center justify-center gap-2">
            {activeSaree.originalPrice && (
              <span className="text-sm text-[#a69890] line-through">
                {formatINR(activeSaree.originalPrice)}
              </span>
            )}
            <span className="text-lg font-bold text-[#c89b4b]">
              {formatINR(activeSaree.price)}
            </span>
          </div>

          {/* Prev / Add to cart / Heart / Next */}
          <div className="mt-5 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] text-[#171210] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() =>
                addToCart({
                  id: activeSaree.id,
                  name: activeSaree.name,
                  price: activeSaree.price,
                  image: activeSaree.image,
                  category: 'BRIDAL SILK',
                })
              }
              className="min-w-[175px] rounded-full bg-[#6e1220] hover:bg-[#851627] px-7 py-2.5 text-sm font-semibold text-white shadow-md transition cursor-pointer"
            >
              Add to cart
            </button>

            <button
              type="button"
              onClick={() =>
                toggleWishlist({
                  id: activeSaree.id,
                  name: activeSaree.name,
                  price: activeSaree.price,
                  image: activeSaree.image,
                  category: 'BRIDAL SILK',
                })
              }
              aria-label="Save bridal saree"
              className={`flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${
                liked
                  ? 'border-[#c6184c] bg-[#fdecef] text-[#c6184c]'
                  : 'border-[#dfd5cb] text-[#2a1f1a] hover:border-[#6e1220]'
              }`}
            >
              <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next bridal saree"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] text-[#171210] hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
