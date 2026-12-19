import React, { useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { STYLED_LOOKS, formatINR, type StyledLook } from '../data/catalog';
import { useStore } from '../context/StoreContext';

interface SilkCardProps {
  look: StyledLook;
  index: number;
  total: number;
}

function SilkArcCard({ look, index, total }: SilkCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, pressed: false });

  // Gentle arc curve across 6 cards
  const mid = (total - 1) / 2;
  const delta = index - mid;
  const baseRotate = delta * 3.8;
  const baseTranslateY = Math.pow(delta, 2) * 5.2;

  const sareePiece = look.pieces[0];
  const liked = isWishlisted(sareePiece.id);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt((prev) => ({ ...prev, rx: -y * 14, ry: x * 14 }));
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, pressed: false });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseDown={() => setTilt((p) => ({ ...p, pressed: true }))}
      onMouseUp={() => setTilt((p) => ({ ...p, pressed: false }))}
      style={{
        transform: `translateY(${baseTranslateY}px) rotate(${baseRotate}deg) perspective(850px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${tilt.pressed ? 0.96 : 1})`,
        backgroundColor: look.cardColor,
      }}
      className="relative shrink-0 w-[235px] sm:w-[255px] h-[395px] sm:h-[420px] rounded-2xl p-4 shadow-[0_20px_38px_rgba(23,14,10,0.18)] transition-transform duration-200 ease-out cursor-pointer select-none overflow-hidden group"
    >
      {/* Subtle dashed stitched inner border */}
      <div className="pointer-events-none absolute inset-2.5 rounded-xl border border-dashed border-white/25" />

      {/* Giant Condensed Title Behind Model */}
      <div
        style={{ color: look.titleColor }}
        className="pointer-events-none relative z-0 pt-2 text-center font-[var(--font-display)] leading-[0.88] tracking-tight uppercase opacity-95"
      >
        <div className="text-[44px] sm:text-[48px]">{look.cardTitleLine1}</div>
        <div className="text-[44px] sm:text-[48px]">{look.cardTitleLine2}</div>
      </div>

      {/* Model Cutout Standing in Front of Title */}
      <div className="pointer-events-none absolute inset-x-0 bottom-4 top-12 z-10 flex items-end justify-center">
        <img
          src={look.modelImage}
          alt={look.title}
          className="h-[88%] w-auto object-contain drop-shadow-[0_14px_20px_rgba(0,0,0,0.42)] transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      {/* Top-Right Heart Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleWishlist({
            id: sareePiece.id,
            name: sareePiece.name,
            price: sareePiece.price,
            image: sareePiece.image,
            category: 'SAREE',
          });
        }}
        aria-label={`Save ${look.title}`}
        className={`absolute top-4 right-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110 cursor-pointer ${
          liked ? 'text-[#c6184c]' : 'text-[#2b201b]'
        }`}
      >
        <Heart className={`h-4 w-4 ${liked ? 'fill-current' : ''}`} />
      </button>

      {/* Bottom-Left Price */}
      <div
        style={{ color: look.titleColor }}
        className="absolute bottom-4 left-5 z-20 text-sm font-bold tracking-wide drop-shadow"
      >
        {formatINR(look.sareePrice)}
      </div>

      {/* Bottom-Right Black Plus Button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          addToCart({
            id: sareePiece.id,
            name: sareePiece.name,
            price: sareePiece.price,
            image: sareePiece.image,
            category: 'SAREE',
          });
        }}
        aria-label={`Add ${look.title} to bag`}
        className="absolute bottom-3.5 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-[#110e0d] text-white border border-white/60 shadow-lg hover:bg-[#6e1220] hover:scale-110 active:scale-95 transition cursor-pointer"
      >
        <Plus className="h-4 w-4" />
      </button>
    </div>
  );
}

export function PickASilkSection() {
  return (
    <section id="pick-a-silk" className="relative bg-white py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-[1400px] px-6 sm:px-10">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <h2 className="text-4xl sm:text-5xl lg:text-[54px] font-extrabold tracking-tight text-[#171210] leading-none">
            Pick a <span className="text-[#6e1220]">Silk</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#5c514b] max-w-xs sm:text-right leading-relaxed">
            Tilt a card, press it, poke the silk. Hit{' '}
            <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#110e0d] text-white text-[10px] align-middle mx-0.5">
              +
            </span>{' '}
            to drop a saree into your bag.
          </p>
        </div>

        {/* Fanned Curved Arc of Cards */}
        <div className="flex items-center justify-start xl:justify-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar pt-6 pb-16 px-4">
          {STYLED_LOOKS.map((look, index) => (
            <SilkArcCard
              key={look.id}
              look={look}
              index={index}
              total={STYLED_LOOKS.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
