import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Heart,
  Menu,
  ShieldCheck,
  TrendingDown,
  TrendingUp,
  User,
  X,
  CalendarDays,
} from "lucide-react";
import { GOLD_RATES } from "../data/catalog";
import type { CustomerUser, ShopConfig } from "../types/store";
import { LUXURY_EASE } from "./LuxuryMotion";

interface NavbarProps {
  shop: ShopConfig;
  currentUser: CustomerUser | null;
  wishlistCount: number;
  onOpenAccount: () => void;
  onOpenBooking: () => void;
}

export function Navbar({
  shop,
  currentUser,
  wishlistCount,
  onOpenAccount,
  onOpenBooking,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Lookbook", href: "#lookbook" },
    { label: "Campaign Film", href: "#campaign" },
    { label: "Collections", href: "#catalog" },
    { label: "Assurance", href: "#assurance" },
  ];

  // Duplicate ticker array for seamless infinite marquee loop
  const tickerItems = [...GOLD_RATES, ...GOLD_RATES];

  return (
    <>
      {/* Continuous Live Gold Rate Ticker Bar */}
      <div
        className="w-full bg-[#0B3B2E] text-[#FAF7F2] border-b border-[#D4AF37]/30 overflow-hidden select-none marquee-container"
        aria-label="Live Sample Bullion Rates"
      >
        <div className="flex items-center h-9 text-[11px] tracking-[0.14em] uppercase font-medium">
          <div className="shrink-0 z-10 bg-[#07281F] px-3.5 h-full flex items-center gap-2 border-r border-[#D4AF37]/30 text-[#E7CB6B]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D4AF37] opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#D4AF37]" />
            </span>
            <span className="whitespace-nowrap font-semibold">Live Rates</span>
          </div>

          <div className="overflow-hidden flex-1">
            <div className="animate-marquee flex items-center gap-8 pr-8">
              {tickerItems.map((item, idx) => (
                <div
                  key={`${item.label}-${idx}`}
                  className="flex items-center gap-2 whitespace-nowrap tabular-nums"
                >
                  <span className="text-[#E7CB6B] font-semibold">{item.label}</span>
                  <span className="text-[#FAF7F2]/60 text-[10px]">({item.purity})</span>
                  <span className="text-[#FAF7F2] font-medium">{item.rate}</span>
                  <span
                    className={`inline-flex items-center gap-0.5 text-[10px] ${
                      item.up ? "text-emerald-300" : "text-rose-300"
                    }`}
                  >
                    {item.up ? (
                      <TrendingUp className="w-3 h-3" />
                    ) : (
                      <TrendingDown className="w-3 h-3" />
                    )}
                    {item.delta}
                  </span>
                  <span className="text-[#D4AF37]/40 ml-2">◆</span>
                </div>
              ))}
              <div className="flex items-center gap-2 whitespace-nowrap text-[#E7CB6B]">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>BIS 916 Hallmark &amp; 6-Digit HUID Certified</span>
                <span className="text-[#D4AF37]/40 ml-2">◆</span>
              </div>
              <div className="flex items-center gap-2 whitespace-nowrap text-[#FAF7F2]/80">
                <span>Indicative Showroom Bullion Rates · {shop.area}</span>
                <span className="text-[#D4AF37]/40 ml-2">◆</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 z-40 w-full bg-[#FAF7F2]/94 backdrop-blur-md border-b border-[#D4AF37]/25 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          {/* Brand Crest & Dynamic Shop Name */}
          <a
            href="#top"
            className="flex items-center gap-3 group shrink-0 min-w-0"
            aria-label={`${shop.shopName} home`}
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#0B3B2E] border border-[#D4AF37] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300 shrink-0">
              <svg
                viewBox="0 0 36 36"
                fill="none"
                className="w-6 h-6 text-[#D4AF37]"
                aria-hidden="true"
              >
                <path
                  d="M18 4L28 18L18 32L8 18L18 4Z"
                  stroke="currentColor"
                  strokeWidth="1.4"
                />
                <path
                  d="M18 10L23.5 18L18 26L12.5 18L18 10Z"
                  fill="currentColor"
                  fillOpacity="0.22"
                  stroke="currentColor"
                  strokeWidth="1.1"
                />
                <circle cx="18" cy="18" r="2.2" fill="currentColor" />
              </svg>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#0B3B2E] leading-none truncate">
                {shop.shopName}
              </span>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#5C1A24] mt-1 font-medium truncate">
                {shop.area}
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-xs uppercase tracking-[0.18em] text-[#1A1614]/80 hover:text-[#0B3B2E] transition-colors font-medium relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#D4AF37] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              onClick={onOpenBooking}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-[11px] uppercase tracking-[0.16em] font-semibold text-[#0B3B2E] border border-[#0B3B2E]/35 rounded-full hover:border-[#D4AF37] hover:bg-[#0B3B2E] hover:text-[#FAF7F2] transition-all duration-300 cursor-pointer"
            >
              <CalendarDays className="w-3.5 h-3.5" />
              Book Visit
            </button>

            <button
              onClick={onOpenAccount}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full bg-[#0B3B2E] text-[#FAF7F2] border border-[#D4AF37]/40 hover:bg-[#5C1A24] transition-all duration-300 text-[11px] uppercase tracking-[0.14em] font-medium gold-shimmer cursor-pointer"
              aria-label="Account and Wishlist"
            >
              {currentUser ? (
                <span className="w-5 h-5 rounded-full bg-[#D4AF37] text-[#0B3B2E] flex items-center justify-center font-bold text-[10px]">
                  {currentUser.name.charAt(0).toUpperCase()}
                </span>
              ) : (
                <User className="w-3.5 h-3.5 text-[#E7CB6B]" />
              )}
              <span className="hidden md:inline">
                {currentUser ? currentUser.name.split(" ")[0] : "Account"}
              </span>
              <span className="inline-flex items-center gap-1 pl-1.5 ml-0.5 border-l border-[#FAF7F2]/25 text-[#E7CB6B]">
                <Heart className="w-3.5 h-3.5 fill-current" />
                <span className="tabular-nums font-semibold">{wishlistCount}</span>
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 rounded-full text-[#0B3B2E] border border-[#0B3B2E]/20 hover:bg-[#0B3B2E]/5 cursor-pointer"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: LUXURY_EASE }}
              className="lg:hidden overflow-hidden border-t border-[#D4AF37]/20 bg-[#FAF7F2]"
            >
              <div className="px-6 py-5 flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-sm uppercase tracking-[0.18em] text-[#0B3B2E] font-medium py-1 border-b border-[#D4AF37]/15"
                  >
                    {link.label}
                  </a>
                ))}
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenBooking();
                  }}
                  className="mt-2 w-full py-3 rounded-full bg-[#0B3B2E] text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-semibold flex items-center justify-center gap-2"
                >
                  <CalendarDays className="w-4 h-4 text-[#D4AF37]" />
                  Book Private Store Visit
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
