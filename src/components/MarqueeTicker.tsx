import { HERO_TICKER_ITEMS } from '../data/catalog';

export function MarqueeTicker() {
  const items = [...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS, ...HERO_TICKER_ITEMS];

  return (
    <div className="relative w-full overflow-hidden bg-[#2b050b] border-y border-[#c89b4b]/30 py-2.5 select-none">
      <div className="animate-marquee flex items-center gap-8 whitespace-nowrap">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-3 text-xs sm:text-[13px] tracking-wide">
            <span className="text-[#c89b4b] text-[10px]">◆</span>
            <span className="font-bold tracking-[0.14em] uppercase text-[#e6c17a]">
              {item.tag}
            </span>
            <span className="text-[#f5ebe4]/85 font-normal">{item.text}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
