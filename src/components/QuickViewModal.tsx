import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Heart,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { formatINR, type JewelryItem } from "../data/catalog";
import type { ShopConfig } from "../types/store";

interface QuickViewModalProps {
  item: JewelryItem | null;
  shop: ShopConfig;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onBookViewing: (item: JewelryItem) => void;
}

export function QuickViewModal({
  item,
  shop,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onBookViewing,
}: QuickViewModalProps) {
  const [viewMode, setViewMode] = useState<"studio" | "model">("studio");

  useEffect(() => {
    setViewMode("studio");
  }, [item]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (item) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [item, onClose]);

  const goldComponent = item ? Math.round(item.estimatedPriceINR * 0.78) : 0;
  const stonesAndMaking = item ? item.estimatedPriceINR - goldComponent : 0;

  const whatsappUrl = item
    ? `https://wa.me/${shop.whatsappPhone}?text=${encodeURIComponent(
        `Namaste ${shop.shopName} (${shop.area})! I am interested in "${item.name}" (${item.hallmarkLabel}, HUID: ${item.huid}, Approx ${item.weightGrams}g, Est. ${formatINR(
          item.estimatedPriceINR
        )}). Could you share current availability and private viewing slots?`
      )}`
    : "#";

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          {/* Blurred Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07281F]/65 backdrop-blur-md"
          />

          {/* Spring Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative z-10 w-full max-w-4xl max-h-[90vh] overflow-hidden rounded-3xl bg-[#FAF7F2] border border-[#D4AF37]/50 shadow-2xl grid grid-cols-1 md:grid-cols-12"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              aria-label="Close Quick View"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#FAF7F2]/90 backdrop-blur-md border border-[#D4AF37]/40 text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Visual Gallery */}
            <div className="md:col-span-6 bg-[#F3EDE2] relative flex flex-col justify-between">
              <div className="relative aspect-square md:aspect-auto md:flex-1 min-h-[290px] overflow-hidden">
                <img
                  src={item.studioImage}
                  alt={item.name}
                  className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
                    viewMode === "studio" ? "opacity-100" : "opacity-0"
                  }`}
                />
                <img
                  src={item.modelImage}
                  alt={`${item.name} lookbook view`}
                  className={`absolute inset-0 w-full h-full object-cover object-top transition-opacity duration-500 ${
                    viewMode === "model" ? "opacity-100" : "opacity-0"
                  }`}
                />

                {/* Top Hallmark pill */}
                <div className="absolute top-4 left-4 flex flex-col gap-1.5 items-start">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0B3B2E]/90 text-[#E7CB6B] border border-[#D4AF37]/50 text-[10px] uppercase tracking-[0.14em] font-semibold">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {item.hallmarkLabel} · HUID {item.huid}
                  </span>
                </div>

                {/* View Mode Switcher */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 p-1 rounded-full bg-[#0B3B2E]/85 backdrop-blur-md border border-[#D4AF37]/45">
                  <button
                    type="button"
                    onClick={() => setViewMode("studio")}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer ${
                      viewMode === "studio"
                        ? "bg-[#D4AF37] text-[#0B3B2E]"
                        : "text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
                    }`}
                  >
                    Studio View
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode("model")}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] uppercase tracking-[0.14em] font-semibold transition-colors cursor-pointer ${
                      viewMode === "model"
                        ? "bg-[#D4AF37] text-[#0B3B2E]"
                        : "text-[#FAF7F2]/80 hover:text-[#FAF7F2]"
                    }`}
                  >
                    On Model
                  </button>
                </div>
              </div>
            </div>

            {/* Right Specifications & CTAs */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto luxury-scroll max-h-[60vh] md:max-h-[90vh]">
              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#5C1A24] font-semibold">
                  <MapPin className="w-3 h-3" />
                  <span>{item.origin}</span>
                </div>

                <h2
                  id="quick-view-title"
                  className="mt-2 font-serif text-3xl sm:text-[34px] leading-[1.12] text-[#0B3B2E] font-semibold pr-6"
                >
                  {item.name}
                </h2>

                <div className="mt-4 flex items-baseline gap-3 pb-4 border-b border-[#D4AF37]/25">
                  <span className="font-serif text-3xl font-bold text-[#0B3B2E] tabular-nums">
                    {formatINR(item.estimatedPriceINR)}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.12em] text-[#6B615A]">
                    Estimated (incl. indicative GST)
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#4A413C] font-light">
                  {item.description}
                </p>

                {/* Key Spec Table */}
                <div className="mt-5 grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F3EDE2] border border-[#D4AF37]/25">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B615A]">
                      Net Gold Weight
                    </span>
                    <p className="font-semibold text-[#0B3B2E] mt-0.5 tabular-nums">
                      {item.weightGrams.toFixed(1)} grams
                    </p>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F3EDE2] border border-[#D4AF37]/25">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B615A]">
                      Purity &amp; HUID
                    </span>
                    <p className="font-semibold text-[#0B3B2E] mt-0.5">
                      {item.purity} · {item.huid}
                    </p>
                  </div>
                  <div className="col-span-2 p-3 rounded-xl bg-[#F3EDE2] border border-[#D4AF37]/25">
                    <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B615A]">
                      Gemstones &amp; Setting
                    </span>
                    <p className="font-medium text-[#0B3B2E] mt-0.5">
                      {item.gemstones}
                    </p>
                  </div>
                  <div className="col-span-2 p-3 rounded-xl bg-[#FAF7F2] border border-[#D4AF37]/30 flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                    <p className="text-[11px] leading-relaxed text-[#5C1A24]">
                      <strong className="font-semibold">Artisan Note:</strong>{" "}
                      {item.craftNote}
                    </p>
                  </div>
                </div>

                {/* Transparent Breakup Estimate */}
                <div className="mt-4 pt-3 border-t border-[#D4AF37]/20 text-[11px] text-[#5A514C] space-y-1 tabular-nums">
                  <div className="flex justify-between">
                    <span>Indicative Metal Value ({item.purity})</span>
                    <span className="font-medium text-[#0B3B2E]">
                      {formatINR(goldComponent)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Gemstones &amp; Hand-Setting Craft</span>
                    <span className="font-medium text-[#0B3B2E]">
                      {formatINR(stonesAndMaking)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  onClick={() => onBookViewing(item)}
                  className="gold-shimmer w-full py-3.5 rounded-full bg-[#0B3B2E] hover:bg-[#07281F] text-[#FAF7F2] border border-[#D4AF37]/50 text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <CalendarDays className="w-4 h-4 text-[#E7CB6B]" />
                  <span>Book Private Viewing</span>
                </button>

                <div className="grid grid-cols-12 gap-2.5">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="col-span-9 py-3 rounded-full bg-[#25D366]/12 hover:bg-[#25D366] text-[#0B3B2E] hover:text-white border border-[#25D366]/45 text-[11px] uppercase tracking-[0.14em] font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(item.id)}
                    aria-label={
                      isWishlisted ? "Remove from Wishlist" : "Save to Wishlist"
                    }
                    className={`col-span-3 py-3 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                      isWishlisted
                        ? "bg-[#5C1A24] border-[#D4AF37] text-[#FAF7F2]"
                        : "bg-transparent border-[#5C1A24]/35 text-[#5C1A24] hover:bg-[#5C1A24] hover:text-[#FAF7F2]"
                    }`}
                  >
                    <Heart
                      className={`w-4 h-4 ${isWishlisted ? "fill-current" : ""}`}
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
