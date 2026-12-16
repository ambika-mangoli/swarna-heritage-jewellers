import { AnimatePresence, motion } from "framer-motion";
import { Eye, Heart, ShieldCheck, Sparkles } from "lucide-react";
import {
  CATALOG_ITEMS,
  CATEGORIES,
  formatINR,
  type CategoryKey,
  type JewelryItem,
} from "../data/catalog";
import { EditorialReveal, LUXURY_EASE, TiltCard3D } from "./LuxuryMotion";

interface CatalogSectionProps {
  activeCategory: CategoryKey;
  onChangeCategory: (category: CategoryKey) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (item: JewelryItem) => void;
}

export function CatalogSection({
  activeCategory,
  onChangeCategory,
  wishlistIds,
  onToggleWishlist,
  onQuickView,
}: CatalogSectionProps) {
  const currentMeta = CATEGORIES.find((c) => c.key === activeCategory) ?? CATEGORIES[0];
  const filteredItems = CATALOG_ITEMS.filter(
    (item) => item.category === activeCategory
  );

  return (
    <section
      id="catalog"
      className="relative w-full py-20 sm:py-28 bg-[#FAF7F2] scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <EditorialReveal className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#5C1A24] font-semibold mb-3">
            Curated Showroom Editions · 32 Masterpieces
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-[54px] leading-[1.06] text-[#0B3B2E] font-medium">
            The Flagship <span className="italic text-[#5C1A24]">Collection</span>
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-[#5A514C] font-light">
            {currentMeta.tagline} Hover any creation to reveal how it drapes on
            our lookbook muse.
          </p>
        </EditorialReveal>

        {/* Category Tabs with shared layoutId indicator */}
        <div
          className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 mb-12 border-b border-[#D4AF37]/25 pb-4"
          role="tablist"
          aria-label="Jewelry Categories"
        >
          {CATEGORIES.map((cat) => {
            const isActive = cat.key === activeCategory;
            return (
              <button
                key={cat.key}
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeCategory(cat.key)}
                className={`relative px-5 py-2.5 rounded-full text-xs uppercase tracking-[0.16em] font-semibold transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#FAF7F2]"
                    : "text-[#0B3B2E]/75 hover:text-[#0B3B2E]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeCatalogTabPill"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#0B3B2E] border border-[#D4AF37]/60 shadow-md shadow-[#0B3B2E]/15 z-0"
                  />
                )}
                <span className="relative z-10">{cat.label}</span>
                <span
                  className={`relative z-10 ml-2 text-[10px] ${
                    isActive ? "text-[#E7CB6B]" : "text-[#5C1A24]/60"
                  }`}
                >
                  8
                </span>
              </button>
            );
          })}
        </div>

        {/* 8-Item Grid per Tab */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
          >
            {filteredItems.map((item) => {
              const isWishlisted = wishlistIds.includes(item.id);
              return (
                <TiltCard3D key={item.id} maxTilt={6} className="h-full">
                  <article className="gold-shimmer group relative h-full flex flex-col rounded-2xl overflow-hidden bg-[#FFFFFF] border border-[#D4AF37]/30 shadow-sm hover:shadow-xl hover:shadow-[#0B3B2E]/12 transition-shadow duration-500">
                    {/* Media Container with 0.5s Crossfade Studio -> Model */}
                    <div
                      onClick={() => onQuickView(item)}
                      className="relative aspect-square overflow-hidden bg-[#F3EDE2] cursor-pointer"
                    >
                      {/* Studio Photo (Default) */}
                      <img
                        src={item.studioImage}
                        alt={item.name}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out opacity-100 group-hover:opacity-0"
                      />
                      {/* Model Lookbook Photo (Crossfade on hover - 0.5s) */}
                      <img
                        src={item.modelImage}
                        alt={`${item.name} worn by model`}
                        loading="lazy"
                        className="absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ease-in-out opacity-0 group-hover:opacity-100 scale-105"
                      />

                      {/* Subtle top-bottom hover readability scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07281F]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                      />

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 right-3 flex items-start justify-between gap-2 z-10">
                        <div className="flex flex-col gap-1.5 items-start">
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#0B3B2E]/92 backdrop-blur-sm border border-[#D4AF37]/50 text-[#E7CB6B] text-[10px] uppercase tracking-[0.12em] font-semibold shadow-sm">
                            <ShieldCheck className="w-3 h-3" />
                            {item.hallmarkLabel}
                          </span>
                          {item.isSignature && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#5C1A24] text-[#FAF7F2] text-[9px] uppercase tracking-[0.14em] font-semibold">
                              <Sparkles className="w-2.5 h-2.5 text-[#E7CB6B]" />
                              Signature
                            </span>
                          )}
                        </div>

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(item.id);
                          }}
                          aria-label={
                            isWishlisted
                              ? `Remove ${item.name} from wishlist`
                              : `Add ${item.name} to wishlist`
                          }
                          className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md border transition-all duration-300 cursor-pointer shadow-sm ${
                            isWishlisted
                              ? "bg-[#5C1A24] border-[#D4AF37] text-[#FAF7F2] scale-105"
                              : "bg-[#FAF7F2]/90 border-[#D4AF37]/40 text-[#0B3B2E] hover:bg-[#5C1A24] hover:text-[#FAF7F2] hover:border-[#D4AF37]"
                          }`}
                        >
                          <Heart
                            className={`w-4 h-4 ${
                              isWishlisted ? "fill-current" : ""
                            }`}
                          />
                        </button>
                      </div>

                      {/* Quick View Reveal Pill */}
                      <div className="absolute bottom-3 inset-x-3 flex items-center justify-between z-10 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#FAF7F2] font-medium drop-shadow">
                          Worn Look
                        </span>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onQuickView(item);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF7F2] text-[#0B3B2E] hover:bg-[#D4AF37] text-[10px] uppercase tracking-[0.14em] font-bold shadow-md transition-colors cursor-pointer"
                        >
                          <Eye className="w-3 h-3" />
                          <span>Quick View</span>
                        </button>
                      </div>
                    </div>

                    {/* Product Details */}
                    <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between bg-[#FFFFFF]">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-[0.14em] text-[#5C1A24] font-semibold">
                          <span>HUID · {item.huid}</span>
                          <span className="text-[#5A514C] font-medium tabular-nums">
                            {item.weightGrams.toFixed(1)} g
                          </span>
                        </div>

                        <h3
                          onClick={() => onQuickView(item)}
                          className="mt-1.5 font-serif text-[21px] leading-[1.2] text-[#0B3B2E] font-semibold hover:text-[#5C1A24] transition-colors cursor-pointer line-clamp-2"
                        >
                          {item.name}
                        </h3>

                        <p className="mt-1 text-[11px] text-[#6B615A] line-clamp-1">
                          {item.origin}
                        </p>
                      </div>

                      <div className="mt-4 pt-3.5 border-t border-[#D4AF37]/20 flex items-end justify-between gap-2">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#6B615A]">
                            Est. Price
                          </p>
                          <p className="font-serif text-[22px] leading-none font-bold text-[#0B3B2E] tabular-nums mt-0.5">
                            {formatINR(item.estimatedPriceINR)}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onQuickView(item)}
                          className="px-3 py-1.5 rounded-full border border-[#0B3B2E]/25 text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-[#FAF7F2] text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer"
                        >
                          Details
                        </button>
                      </div>
                    </div>
                  </article>
                </TiltCard3D>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
