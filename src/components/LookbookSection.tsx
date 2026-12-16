import { ArrowUpRight } from "lucide-react";
import { LOOKBOOK_CARDS, type CategoryKey } from "../data/catalog";
import { EditorialReveal, TiltCard3D } from "./LuxuryMotion";

interface LookbookSectionProps {
  onSelectLook: (category: CategoryKey) => void;
}

export function LookbookSection({ onSelectLook }: LookbookSectionProps) {
  return (
    <section
      id="lookbook"
      className="relative w-full py-20 sm:py-28 bg-[#FAF7F2] border-t border-[#D4AF37]/20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <EditorialReveal className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#5C1A24] font-semibold mb-3">
              Editorial Lookbook
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#0B3B2E] font-medium">
              Worn With <span className="italic text-[#5C1A24]">Grace</span>
            </h2>
          </div>
          <p className="text-[15px] leading-relaxed text-[#5A514C] max-w-md font-light">
            Explore four signature chapters styled on our muses—from candlelit
            bridal pheras to luminous everyday diamond wear.
          </p>
        </EditorialReveal>

        {/* 4 Portrait Lookbook Cards with 3D Tilt & Gold Shimmer */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7">
          {LOOKBOOK_CARDS.map((card, index) => (
            <EditorialReveal key={card.id} delay={index * 0.1} className="h-full">
              <TiltCard3D maxTilt={7} className="h-full">
                <article
                  onClick={() => onSelectLook(card.category)}
                  className="gold-shimmer group relative h-full flex flex-col rounded-2xl overflow-hidden bg-[#0B3B2E] border border-[#D4AF37]/35 shadow-lg shadow-[#0B3B2E]/10 hover:shadow-2xl hover:shadow-[#0B3B2E]/20 transition-shadow duration-500 cursor-pointer"
                >
                  {/* 3:4 Portrait Media */}
                  <div className="relative aspect-[3/4] overflow-hidden bg-[#133A2E]">
                    <img
                      src={card.image}
                      alt={`${card.title} lookbook portrait`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#07281F] via-[#07281F]/30 to-transparent opacity-90"
                    />

                    {/* Top subtle hallmark pill */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                      <span className="px-2.5 py-1 rounded-full bg-[#0B3B2E]/85 backdrop-blur-sm border border-[#D4AF37]/45 text-[#E7CB6B] text-[10px] uppercase tracking-[0.14em] font-semibold">
                        {card.purityTag}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-[#FAF7F2]/90 text-[#0B3B2E] text-[10px] uppercase tracking-[0.12em] font-semibold">
                        {card.pieceCount}
                      </span>
                    </div>

                    {/* Inner bottom editorial overlay */}
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col justify-end text-[#FAF7F2]">
                      <h3 className="font-serif text-2xl sm:text-[26px] leading-tight text-[#FAF7F2] font-medium">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#FAF7F2]/80 line-clamp-2 font-light">
                        {card.subtitle}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLook(card.category);
                        }}
                        className="mt-4 w-full inline-flex items-center justify-between px-4 py-2.5 rounded-full bg-[#FAF7F2]/12 hover:bg-[#D4AF37] border border-[#D4AF37]/55 text-[#E7CB6B] hover:text-[#0B3B2E] text-[11px] uppercase tracking-[0.16em] font-semibold backdrop-blur-sm transition-all duration-300 cursor-pointer"
                      >
                        <span>Shop This Look</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              </TiltCard3D>
            </EditorialReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
