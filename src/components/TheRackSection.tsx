import { useState, useMemo, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Heart, X, CheckCircle2 } from 'lucide-react';
import { RACK_ITEMS, formatINR, type RackItem } from '../data/catalog';
import { useStore } from '../context/StoreContext';

type FilterChip = 'All pieces' | 'Silk Sarees' | 'Silk Blouses' | 'Zari & Brocade' | 'Bridal Edit';

const FILTER_CHIPS: FilterChip[] = [
  'All pieces',
  'Silk Sarees',
  'Silk Blouses',
  'Zari & Brocade',
  'Bridal Edit',
];

export function TheRackSection() {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeFilter, setActiveFilter] = useState<FilterChip>('Silk Sarees');
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedItem, setSelectedItem] = useState<RackItem | null>(null);
  const [viewSide, setViewSide] = useState<'front' | 'back'>('front');
  const [selectedSize, setSelectedSize] = useState<number | null>(null);
  const [showAvailability, setShowAvailability] = useState(false);

  const filteredItems = useMemo(() => {
    if (activeFilter === 'All pieces') return RACK_ITEMS;
    return RACK_ITEMS.filter((item) => item.tags.includes(activeFilter));
  }, [activeFilter]);

  const countFor = (chip: FilterChip) => {
    if (chip === 'All pieces') return RACK_ITEMS.length;
    return RACK_ITEMS.filter((item) => item.tags.includes(chip)).length;
  };

  const activeHoverItem = useMemo(() => {
    if (hoveredId) {
      return filteredItems.find((i) => i.id === hoveredId) ?? filteredItems[Math.floor(filteredItems.length / 2)];
    }
    return filteredItems[Math.floor(filteredItems.length / 2)] ?? filteredItems[0];
  }, [hoveredId, filteredItems]);

  const openDetail = (item: RackItem) => {
    setSelectedItem(item);
    setViewSide('front');
    setSelectedSize(null);
    setShowAvailability(false);
  };

  const stepDetail = (dir: -1 | 1) => {
    if (!selectedItem) return;
    const list = filteredItems.length > 0 ? filteredItems : RACK_ITEMS;
    const idx = list.findIndex((i) => i.id === selectedItem.id);
    const nextIdx = (idx + dir + list.length) % list.length;
    openDetail(list[nextIdx]);
  };

  useEffect(() => {
    if (!selectedItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
      if (e.key === 'ArrowLeft') stepDetail(-1);
      if (e.key === 'ArrowRight') stepDetail(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleDetailAddToCart = () => {
    if (!selectedItem || !selectedSize) return;
    addToCart({
      id: selectedItem.id,
      name: selectedItem.name,
      price: selectedItem.price,
      image: selectedItem.frontImage,
      category: selectedItem.category.toUpperCase(),
      size: selectedSize,
    });
  };

  return (
    <section
      id="the-rack"
      className="relative bg-white py-20 sm:py-24 border-t border-[#f0e8df] overflow-hidden"
    >
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Top Header */}
        <div className="text-center">
          <div className="inline-flex items-center gap-3 mb-3">
            <span className="h-[1px] w-5 bg-[#c89b4b]" />
            <span className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#7a6b63]">
              The Collection
            </span>
            <span className="h-[1px] w-5 bg-[#c89b4b]" />
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-tight">
            Every silk,{' '}
            <span className="text-maroon-gold-gradient">on the rail.</span>
          </h2>

          {/* Filter Chips */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
            {FILTER_CHIPS.map((chip) => {
              const active = activeFilter === chip;
              return (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setActiveFilter(chip);
                    setHoveredId(null);
                  }}
                  className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#6e1220] text-white ring-2 ring-[#dfb971]/60 ring-offset-2 shadow-md'
                      : 'border border-[#e7ddd2] bg-white text-[#2a1f1a] hover:border-[#c89b4b]'
                  }`}
                >
                  <span>{chip}</span>
                  <span
                    className={`flex h-5 min-w-[20px] items-center justify-center rounded-full px-1.5 text-[11px] font-semibold ${
                      active
                        ? 'bg-white text-[#6e1220]'
                        : 'bg-[#f6efe7] text-[#8a6a42]'
                    }`}
                  >
                    {countFor(chip)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Clothes Rail Stage */}
        <div className="relative mt-14 sm:mt-16">
          {/* Chrome Rod */}
          <div className="relative mx-auto max-w-[1180px]">
            <div className="h-[6px] w-full rounded-full bg-gradient-to-b from-[#d8dadc] via-[#f8f9fa] to-[#8f9499] shadow-[0_3px_8px_rgba(0,0,0,0.16)]" />
            <div className="absolute -left-1.5 -top-[5px] h-4 w-4 rounded-full bg-gradient-to-br from-[#f2f2f2] to-[#7c8084] shadow" />
            <div className="absolute -right-1.5 -top-[5px] h-4 w-4 rounded-full bg-gradient-to-br from-[#f2f2f2] to-[#7c8084] shadow" />
          </div>

          {/* Hangers Row */}
          <div className="relative mx-auto max-w-[1180px] -mt-[3px] flex items-start justify-center gap-1 sm:gap-2 overflow-x-auto no-scrollbar pt-1 pb-8 px-2 min-h-[340px] sm:min-h-[390px]">
            {filteredItems.map((item, idx) => {
              const isHovered = activeHoverItem?.id === item.id;
              const isBlouse = item.category === 'blouse';

              return (
                <button
                  key={item.id}
                  type="button"
                  onMouseEnter={() => setHoveredId(item.id)}
                  onFocus={() => setHoveredId(item.id)}
                  onClick={() => openDetail(item)}
                  style={{
                    zIndex: isHovered ? 30 : 10 + idx,
                  }}
                  className={`group relative shrink-0 flex flex-col items-center transition-all duration-300 ease-out focus:outline-none cursor-pointer ${
                    isHovered
                      ? 'scale-[1.12] translate-y-2 mx-2 sm:mx-4'
                      : 'opacity-90 hover:opacity-100 -mx-2 sm:-mx-3'
                  }`}
                  aria-label={`Inspect ${item.name}`}
                >
                  {/* Realistic Metal Hook connecting to rail */}
                  <div className="w-[2px] h-4 bg-gradient-to-b from-[#7a7d80] to-[#b5b8bb]" />
                  <img
                    src={item.frontImage}
                    alt={item.name}
                    draggable={false}
                    className={`w-auto object-contain transition-all duration-300 drop-shadow-[0_14px_18px_rgba(20,12,8,0.16)] ${
                      isBlouse
                        ? 'h-[175px] sm:h-[210px] mt-1'
                        : 'h-[250px] sm:h-[310px]'
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Active Hover Caption Below Rail */}
          {activeHoverItem && (
            <div className="text-center mt-1 mb-4 transition-all">
              <p className="text-[11px] font-semibold tracking-[0.22em] uppercase text-[#5c514b]">
                {activeHoverItem.name}{' '}
                <span className="text-[#c89b4b] mx-1.5">·</span>{' '}
                {formatINR(activeHoverItem.price)}
              </p>
              <p className="text-[11px] text-[#9b8d85] mt-1">
                Tap any hanger to inspect front &amp; draped view, choose size, or add to bag
              </p>
            </div>
          )}

          {/* Bottom Edge Captions */}
          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 text-[10px] font-semibold tracking-[0.2em] uppercase text-[#8f827a]">
            <span>Explore the collection · {filteredItems.length} pieces</span>
            <span>Studio silk imagery · Kala Mandir Archive</span>
          </div>
        </div>
      </div>

      {/* Rack Detail Lightbox Overlay (lifts hanger off rail, blurs rail behind) */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-white/80 backdrop-blur-xl p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.name}
        >
          {/* Blurred Ghost Rail Background */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30 blur-[10px] overflow-hidden">
            <div className="flex items-center gap-4">
              {filteredItems.map((i) => (
                <img
                  key={i.id}
                  src={i.frontImage}
                  alt=""
                  className="h-[260px] w-auto object-contain"
                />
              ))}
            </div>
          </div>

          {/* Close Button Top Right */}
          <button
            type="button"
            onClick={() => setSelectedItem(null)}
            className="absolute top-6 right-6 z-20 inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.22em] uppercase text-[#2a1f1a] hover:text-[#6e1220] transition cursor-pointer"
          >
            <span>Close</span>
            <X className="h-4 w-4" />
          </button>

          {/* Left Arrow */}
          <button
            type="button"
            onClick={() => stepDetail(-1)}
            aria-label="Previous piece"
            className="absolute left-4 sm:left-10 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] bg-white/90 text-[#171210] shadow-sm hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          {/* Right Arrow */}
          <button
            type="button"
            onClick={() => stepDetail(1)}
            aria-label="Next piece"
            className="absolute right-4 sm:right-10 top-1/2 -translate-y-1/2 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#dfd5cb] bg-white/90 text-[#171210] shadow-sm hover:border-[#6e1220] hover:text-[#6e1220] transition cursor-pointer"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Center Lifted Product Stage */}
          <div className="relative z-10 flex flex-col items-center max-w-md w-full text-center">
            <div className="relative h-[300px] sm:h-[360px] flex items-center justify-center mb-5">
              <img
                src={viewSide === 'front' ? selectedItem.frontImage : selectedItem.backImage}
                alt={selectedItem.name}
                className="h-full w-auto object-contain drop-shadow-[0_24px_34px_rgba(20,10,8,0.22)] transition-all duration-300"
              />
            </div>

            <h3 className="text-[13px] sm:text-sm font-bold tracking-[0.18em] uppercase text-[#171210]">
              {selectedItem.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#6c5f58]">
              {formatINR(selectedItem.price)}.00
            </p>
            <p className="mt-0.5 text-[11px] text-[#8f827a]">{selectedItem.fabric}</p>

            {/* Front / Back Toggle */}
            <div className="mt-4 inline-flex items-center rounded-full border border-[#d6cbc0] bg-white p-0.5 shadow-xs">
              <button
                type="button"
                onClick={() => setViewSide('front')}
                className={`rounded-full px-4 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase transition cursor-pointer ${
                  viewSide === 'front'
                    ? 'bg-[#171210] text-white'
                    : 'text-[#5c514b] hover:text-[#171210]'
                }`}
              >
                Front
              </button>
              <button
                type="button"
                onClick={() => setViewSide('back')}
                className={`rounded-full px-4 py-1 text-[10px] font-semibold tracking-[0.16em] uppercase transition cursor-pointer ${
                  viewSide === 'back'
                    ? 'bg-[#171210] text-white'
                    : 'text-[#5c514b] hover:text-[#171210]'
                }`}
              >
                {selectedItem.category === 'saree' ? 'Draped' : 'Back / Styled'}
              </button>
            </div>

            {/* Size Chips 34-42 */}
            <div className="mt-4 flex items-center justify-center gap-2">
              {selectedItem.sizes.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-[11px] font-semibold transition cursor-pointer ${
                      isSelected
                        ? 'bg-[#6e1220] text-white border border-[#6e1220] shadow-sm'
                        : 'border border-[#dfd5cb] bg-white text-[#3d302a] hover:border-[#6e1220]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {/* Primary CTA + Heart */}
            <div className="mt-4 flex items-center justify-center gap-2.5">
              <button
                type="button"
                disabled={!selectedSize}
                onClick={handleDetailAddToCart}
                className={`min-w-[205px] rounded-full px-6 py-2.5 text-[11px] font-bold tracking-[0.16em] uppercase transition ${
                  selectedSize
                    ? 'bg-[#6e1220] hover:bg-[#851627] text-white shadow-md cursor-pointer'
                    : 'bg-[#d6d6d6] text-white cursor-not-allowed'
                }`}
              >
                {selectedSize ? `Add Size ${selectedSize} to Bag` : 'Select a Size'}
              </button>

              <button
                type="button"
                onClick={() =>
                  toggleWishlist({
                    id: selectedItem.id,
                    name: selectedItem.name,
                    price: selectedItem.price,
                    image: selectedItem.frontImage,
                    category: selectedItem.category.toUpperCase(),
                  })
                }
                aria-label="Save to wishlist"
                className={`flex h-10 w-10 items-center justify-center rounded-full border transition cursor-pointer ${
                  isWishlisted(selectedItem.id)
                    ? 'border-[#c6184c] bg-[#fdecef] text-[#c6184c]'
                    : 'border-[#dfd5cb] bg-white text-[#2a1f1a] hover:border-[#6e1220]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isWishlisted(selectedItem.id) ? 'fill-current' : ''}`}
                />
              </button>
            </div>

            {/* See Availability */}
            <button
              type="button"
              onClick={() => setShowAvailability((v) => !v)}
              className="mt-3 text-[10px] font-semibold tracking-[0.18em] uppercase text-[#2a1f1a] underline underline-offset-4 hover:text-[#6e1220] cursor-pointer"
            >
              See Availability
            </button>

            {showAvailability && (
              <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-full bg-[#f8f3ec] border border-[#e5d8c8] px-3.5 py-1 text-[11px] text-[#4a3c35]">
                <CheckCircle2 className="h-3.5 w-3.5 text-[#14533C]" />
                <span>{selectedItem.inStock}</span>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
