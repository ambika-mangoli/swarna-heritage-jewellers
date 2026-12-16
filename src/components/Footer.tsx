import { useState } from "react";
import { Clock, MapPin, Phone, Mail, Store, ArrowRight } from "lucide-react";
import { CATEGORIES, type CategoryKey } from "../data/catalog";
import type { ShopConfig } from "../types/store";

interface FooterProps {
  shop: ShopConfig;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenBooking: () => void;
  onUpdateShopParams: (newShop: string, newArea: string) => void;
}

const DEMO_PRESETS = [
  { shop: "Swarna Heritage Jewellers", area: "Viman Nagar, Pune" },
  { shop: "Kalyan Rajwada Jewels", area: "Banjara Hills, Hyderabad" },
  { shop: "Devika Royal Ornaments", area: "Jayanagar, Bengaluru" },
];

export function Footer({
  shop,
  onSelectCategory,
  onOpenBooking,
  onUpdateShopParams,
}: FooterProps) {
  const [customShop, setCustomShop] = useState("");
  const [customArea, setCustomArea] = useState("");
  const [switcherOpen, setSwitcherOpen] = useState(false);

  const handleApplyCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const s = customShop.trim() || shop.shopName;
    const a = customArea.trim() || shop.area;
    onUpdateShopParams(s, a);
    setCustomShop("");
    setCustomArea("");
  };

  return (
    <footer className="w-full bg-[#07281F] text-[#FAF7F2] border-t border-[#D4AF37]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-[#D4AF37]/20">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#0B3B2E] border border-[#D4AF37] flex items-center justify-center shrink-0">
                <svg
                  viewBox="0 0 36 36"
                  fill="none"
                  className="w-5.5 h-5.5 text-[#D4AF37]"
                  aria-hidden="true"
                >
                  <path
                    d="M18 4L28 18L18 32L8 18L18 4Z"
                    stroke="currentColor"
                    strokeWidth="1.4"
                  />
                  <circle cx="18" cy="18" r="2.2" fill="currentColor" />
                </svg>
              </div>
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F2] leading-none">
                  {shop.shopName}
                </p>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#E7CB6B] mt-1">
                  Fine Gold · Kundan Polki · Diamonds
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-[#FAF7F2]/70 max-w-sm font-light">
              Crafting heirloom Indian jewelry uniting BIS 916 purity, royal
              karigar artistry, and transparent lifetime trust.
            </p>

            <button
              onClick={onOpenBooking}
              className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4AF37] hover:bg-[#E7CB6B] text-[#0B3B2E] text-xs uppercase tracking-[0.16em] font-bold transition-colors cursor-pointer"
            >
              <span>Book Private Bridal Suite</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Collections Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#E7CB6B] font-semibold">
              Collections
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF7F2]/75 font-light">
              {CATEGORIES.map((cat) => (
                <li key={cat.key}>
                  <button
                    onClick={() => onSelectCategory(cat.key)}
                    className="hover:text-[#E7CB6B] transition-colors cursor-pointer"
                  >
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Flagship Showroom Contact */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-[11px] uppercase tracking-[0.22em] text-[#E7CB6B] font-semibold">
              Flagship Showroom
            </h4>
            <ul className="space-y-3 text-sm text-[#FAF7F2]/78 font-light">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FAF7F2] font-medium">
                    {shop.shopName}
                  </strong>
                  <br />
                  Heritage Arcade, {shop.area}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>Open Daily · 11:00 AM – 8:00 PM IST</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span className="tabular-nums">{shop.phoneDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D4AF37] shrink-0" />
                <span>{shop.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Discreet Demo URL Switcher Panel */}
        <div className="mt-8 pt-6 border-b border-[#D4AF37]/15 pb-6">
          <button
            type="button"
            onClick={() => setSwitcherOpen((v) => !v)}
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#E7CB6B]/85 hover:text-[#E7CB6B] font-medium cursor-pointer"
          >
            <Store className="w-3.5 h-3.5" />
            <span>
              {switcherOpen
                ? "Hide Multi-Shop URL Switcher"
                : "Customize Demo Store (?shop= & ?area=)"}
            </span>
          </button>

          {switcherOpen && (
            <div className="mt-4 p-4 sm:p-5 rounded-2xl bg-[#0B3B2E] border border-[#D4AF37]/30 space-y-4">
              <div className="flex flex-wrap gap-2">
                {DEMO_PRESETS.map((preset) => (
                  <button
                    key={preset.shop}
                    type="button"
                    onClick={() => onUpdateShopParams(preset.shop, preset.area)}
                    className={`px-3 py-1.5 rounded-full text-xs border transition-colors cursor-pointer ${
                      shop.shopName === preset.shop && shop.area === preset.area
                        ? "bg-[#D4AF37] text-[#0B3B2E] border-[#D4AF37] font-semibold"
                        : "bg-transparent text-[#FAF7F2]/80 border-[#D4AF37]/35 hover:border-[#D4AF37]"
                    }`}
                  >
                    {preset.shop} · {preset.area}
                  </button>
                ))}
              </div>

              <form
                onSubmit={handleApplyCustom}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3"
              >
                <input
                  type="text"
                  value={customShop}
                  onChange={(e) => setCustomShop(e.target.value)}
                  placeholder="Custom shop name..."
                  className="sm:col-span-5 px-3.5 py-2 rounded-xl bg-[#07281F] border border-[#D4AF37]/35 text-xs text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#D4AF37] focus:outline-none"
                />
                <input
                  type="text"
                  value={customArea}
                  onChange={(e) => setCustomArea(e.target.value)}
                  placeholder="City / area (e.g. Bandra West, Mumbai)..."
                  className="sm:col-span-5 px-3.5 py-2 rounded-xl bg-[#07281F] border border-[#D4AF37]/35 text-xs text-[#FAF7F2] placeholder:text-[#FAF7F2]/40 focus:border-[#D4AF37] focus:outline-none"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 px-4 py-2 rounded-xl bg-[#D4AF37] text-[#0B3B2E] text-xs font-bold uppercase tracking-wider hover:bg-[#E7CB6B] transition-colors cursor-pointer"
                >
                  Apply
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Bottom Copyright Line */}
        <div className="pt-6 pb-14 sm:pb-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#FAF7F2]/55">
          <p>
            © {new Date().getFullYear()} {shop.shopName}. All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            BIS 916 Hallmarked · Prices &amp; gold rates shown are indicative
            showroom estimates.
          </p>
        </div>
      </div>
    </footer>
  );
}
