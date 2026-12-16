import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  Eye,
  Heart,
  LogOut,
  ShieldCheck,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { CATALOG_ITEMS, formatINR, type JewelryItem } from "../data/catalog";
import type { CustomerUser, ShopConfig, StoreAppointment } from "../types/store";

interface AccountDrawerProps {
  open: boolean;
  shop: ShopConfig;
  currentUser: CustomerUser | null;
  users: CustomerUser[];
  wishlistIds: string[];
  appointments: StoreAppointment[];
  onClose: () => void;
  onSignIn: (user: CustomerUser) => void;
  onCreateAccount: (user: CustomerUser) => void;
  onSignOut: () => void;
  onRemoveWishlist: (id: string) => void;
  onQuickView: (item: JewelryItem) => void;
  onOpenBooking: () => void;
}

export function AccountDrawer({
  open,
  shop,
  currentUser,
  users,
  wishlistIds,
  appointments,
  onClose,
  onSignIn,
  onCreateAccount,
  onSignOut,
  onRemoveWishlist,
  onQuickView,
  onOpenBooking,
}: AccountDrawerProps) {
  const [authTab, setAuthTab] = useState<"signin" | "register">("signin");
  const [dashboardTab, setDashboardTab] = useState<"wishlist" | "appointments">(
    "wishlist"
  );

  // Auth form fields
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const wishlistedItems = CATALOG_ITEMS.filter((it) =>
    wishlistIds.includes(it.id)
  );

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");

    const normalizedEmail = email.trim().toLowerCase();
    if (!normalizedEmail.includes("@")) {
      setAuthError("Please enter a valid email address.");
      return;
    }

    if (authTab === "register") {
      if (!name.trim()) {
        setAuthError("Please enter your full name.");
        return;
      }
      if (users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
        setAuthError("An account with this email already exists. Please sign in.");
        return;
      }
      const newUser: CustomerUser = {
        id: `usr-${Date.now()}`,
        name: name.trim(),
        email: normalizedEmail,
        phone: phone.trim(),
        passwordHash: password,
        joinedAt: new Date().toLocaleDateString("en-IN", {
          month: "short",
          year: "numeric",
        }),
        tier: "Royal Heritage Member",
      };
      onCreateAccount(newUser);
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
    } else {
      const existing = users.find(
        (u) => u.email.toLowerCase() === normalizedEmail
      );
      if (!existing) {
        setAuthError(
          "No account found for this email yet. Switch to Create Account to register."
        );
        return;
      }
      if (existing.passwordHash !== password) {
        setAuthError("Incorrect password. Please try again.");
        return;
      }
      onSignIn(existing);
      setEmail("");
      setPassword("");
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Account and Wishlist Drawer"
        >
          {/* Blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07281F]/65 backdrop-blur-sm"
          />

          {/* Spring Slide-Out Drawer */}
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 290, damping: 32 }}
            className="relative z-10 w-full max-w-md h-full bg-[#FAF7F2] border-l border-[#D4AF37]/45 shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-[#0B3B2E] text-[#FAF7F2] border-b border-[#D4AF37]/40 flex items-center justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#E7CB6B] font-semibold">
                  {shop.shopName}
                </p>
                <h2 className="font-serif text-2xl sm:text-[26px] font-medium leading-tight mt-0.5">
                  {currentUser ? "Patron Dashboard" : "Account & Wishlist"}
                </h2>
              </div>

              <button
                onClick={onClose}
                aria-label="Close drawer"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/45 text-[#E7CB6B] hover:bg-[#D4AF37] hover:text-[#0B3B2E] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto luxury-scroll p-6">
              {!currentUser ? (
                <div className="space-y-6">
                  {/* Auth Switcher */}
                  <div className="p-1 rounded-full bg-[#F3EDE2] border border-[#D4AF37]/30 grid grid-cols-2">
                    <button
                      type="button"
                      onClick={() => {
                        setAuthTab("signin");
                        setAuthError("");
                      }}
                      className={`py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                        authTab === "signin"
                          ? "bg-[#0B3B2E] text-[#E7CB6B] shadow-sm"
                          : "text-[#0B3B2E]/70 hover:text-[#0B3B2E]"
                      }`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setAuthTab("register");
                        setAuthError("");
                      }}
                      className={`py-2 rounded-full text-xs uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                        authTab === "register"
                          ? "bg-[#0B3B2E] text-[#E7CB6B] shadow-sm"
                          : "text-[#0B3B2E]/70 hover:text-[#0B3B2E]"
                      }`}
                    >
                      Create Account
                    </button>
                  </div>

                  <p className="text-xs leading-relaxed text-[#5A514C]">
                    Sign in via local browser storage to preserve your private
                    wishlist and view VIP showroom appointment passes across
                    visits.
                  </p>

                  {authError && (
                    <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                      {authError}
                    </div>
                  )}

                  <form onSubmit={handleAuthSubmit} className="space-y-3.5">
                    {authTab === "register" && (
                      <>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-[#0B3B2E] font-semibold mb-1">
                            Full Name
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Meera Kulkarni"
                            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] uppercase tracking-[0.16em] text-[#0B3B2E] font-semibold mb-1">
                            Mobile / WhatsApp
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98200 XXXXX"
                            className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm"
                          />
                        </div>
                      </>
                    )}

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#0B3B2E] font-semibold mb-1">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] uppercase tracking-[0.16em] text-[#0B3B2E] font-semibold mb-1">
                        Password
                      </label>
                      <input
                        type="password"
                        required
                        minLength={4}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••"
                        className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm"
                      />
                    </div>

                    <button
                      type="submit"
                      className="gold-shimmer w-full py-3 rounded-full bg-[#0B3B2E] hover:bg-[#5C1A24] text-[#FAF7F2] border border-[#D4AF37]/50 text-xs uppercase tracking-[0.18em] font-semibold transition-colors cursor-pointer"
                    >
                      {authTab === "signin" ? "Sign In" : "Create Patron Account"}
                    </button>
                  </form>

                  {/* Preview Guest Wishlist even before sign in */}
                  <div className="pt-6 border-t border-[#D4AF37]/25">
                    <div className="flex items-center justify-between mb-3">
                      <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold">
                        <Heart className="w-3.5 h-3.5 text-[#5C1A24] fill-current" />
                        Saved Items ({wishlistedItems.length})
                      </span>
                    </div>

                    {wishlistedItems.length === 0 ? (
                      <p className="text-xs text-[#6B615A] italic">
                        Tap the heart icon on any piece to curate your personal
                        trousseau shortlist.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {wishlistedItems.map((it) => (
                          <div
                            key={it.id}
                            className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#D4AF37]/25"
                          >
                            <img
                              src={it.studioImage}
                              alt={it.name}
                              className="w-12 h-12 rounded-lg object-cover shrink-0"
                            />
                            <div className="flex-1 min-w-0">
                              <p className="font-serif text-base text-[#0B3B2E] font-semibold truncate">
                                {it.name}
                              </p>
                              <p className="text-[11px] text-[#5C1A24] tabular-nums font-medium">
                                {formatINR(it.estimatedPriceINR)}
                              </p>
                            </div>
                            <button
                              onClick={() => onQuickView(it)}
                              className="p-1.5 text-[#0B3B2E] hover:text-[#5C1A24] cursor-pointer"
                              aria-label="View item"
                            >
                              <Eye className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => onRemoveWishlist(it.id)}
                              className="p-1.5 text-[#6B615A] hover:text-rose-600 cursor-pointer"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Signed-In Patron Dashboard */
                <div className="space-y-6">
                  {/* Profile Card */}
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#0B3B2E] to-[#134235] text-[#FAF7F2] border border-[#D4AF37]/50 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-[#D4AF37] text-[#0B3B2E] flex items-center justify-center font-serif text-2xl font-bold shrink-0">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-xl leading-tight font-semibold truncate">
                        {currentUser.name}
                      </p>
                      <p className="text-[11px] text-[#FAF7F2]/75 truncate">
                        {currentUser.email}
                      </p>
                      <span className="mt-1 inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B] font-semibold">
                        <UserCheck className="w-3 h-3" />
                        {currentUser.tier}
                      </span>
                    </div>
                  </div>

                  {/* Dashboard Tabs */}
                  <div className="p-1 rounded-full bg-[#F3EDE2] border border-[#D4AF37]/30 grid grid-cols-2">
                    <button
                      type="button"
                      onClick={() => setDashboardTab("wishlist")}
                      className={`py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                        dashboardTab === "wishlist"
                          ? "bg-[#0B3B2E] text-[#E7CB6B]"
                          : "text-[#0B3B2E]/70"
                      }`}
                    >
                      Wishlist ({wishlistedItems.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setDashboardTab("appointments")}
                      className={`py-2 rounded-full text-[11px] uppercase tracking-[0.14em] font-semibold transition-all cursor-pointer ${
                        dashboardTab === "appointments"
                          ? "bg-[#0B3B2E] text-[#E7CB6B]"
                          : "text-[#0B3B2E]/70"
                      }`}
                    >
                      Visits ({appointments.length})
                    </button>
                  </div>

                  {dashboardTab === "wishlist" ? (
                    wishlistedItems.length === 0 ? (
                      <div className="text-center py-10 px-4 rounded-2xl bg-[#F3EDE2]/60 border border-[#D4AF37]/25">
                        <Heart className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                        <p className="font-serif text-xl text-[#0B3B2E]">
                          Your wishlist is serene
                        </p>
                        <p className="text-xs text-[#6B615A] mt-1">
                          Explore our 32 signature creations and tap the heart to
                          save favorites.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {wishlistedItems.map((item) => (
                          <div
                            key={item.id}
                            className="p-3 rounded-2xl bg-white border border-[#D4AF37]/30 flex gap-3 shadow-xs"
                          >
                            <img
                              src={item.studioImage}
                              alt={item.name}
                              onClick={() => onQuickView(item)}
                              className="w-18 h-18 rounded-xl object-cover shrink-0 cursor-pointer"
                            />
                            <div className="flex-1 min-w-0 flex flex-col justify-between">
                              <div>
                                <p className="text-[10px] uppercase tracking-[0.12em] text-[#5C1A24] font-semibold">
                                  {item.hallmarkLabel} · {item.weightGrams}g
                                </p>
                                <h4
                                  onClick={() => onQuickView(item)}
                                  className="font-serif text-lg leading-tight text-[#0B3B2E] font-semibold truncate cursor-pointer hover:text-[#5C1A24]"
                                >
                                  {item.name}
                                </h4>
                              </div>
                              <div className="flex items-center justify-between mt-2">
                                <span className="font-serif text-lg font-bold text-[#0B3B2E] tabular-nums">
                                  {formatINR(item.estimatedPriceINR)}
                                </span>
                                <div className="flex items-center gap-1.5">
                                  <button
                                    onClick={() => onQuickView(item)}
                                    className="px-2.5 py-1 rounded-full bg-[#F3EDE2] text-[#0B3B2E] text-[10px] uppercase tracking-[0.12em] font-semibold hover:bg-[#D4AF37]/30 cursor-pointer"
                                  >
                                    View
                                  </button>
                                  <button
                                    onClick={() => onRemoveWishlist(item.id)}
                                    className="p-1.5 rounded-full text-[#6B615A] hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                                    aria-label="Remove from wishlist"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )
                  ) : appointments.length === 0 ? (
                    <div className="text-center py-10 px-4 rounded-2xl bg-[#F3EDE2]/60 border border-[#D4AF37]/25">
                      <CalendarDays className="w-8 h-8 text-[#D4AF37] mx-auto mb-2" />
                      <p className="font-serif text-xl text-[#0B3B2E]">
                        No visits scheduled yet
                      </p>
                      <button
                        onClick={() => {
                          onClose();
                          onOpenBooking();
                        }}
                        className="mt-4 px-5 py-2 rounded-full bg-[#0B3B2E] text-[#E7CB6B] text-xs uppercase tracking-[0.16em] font-semibold cursor-pointer"
                      >
                        Book Private Visit
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {appointments.map((apt) => (
                        <div
                          key={apt.id}
                          className="p-4 rounded-2xl bg-white border border-[#D4AF37]/40 shadow-xs space-y-2.5"
                        >
                          <div className="flex items-start justify-between gap-2 pb-2 border-b border-[#D4AF37]/20">
                            <div>
                              <span className="text-[10px] uppercase tracking-[0.16em] text-[#5C1A24] font-semibold block">
                                VIP Pass ID
                              </span>
                              <span className="font-serif text-xl font-bold text-[#0B3B2E] tracking-wider">
                                {apt.id}
                              </span>
                            </div>
                            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-semibold">
                              <ShieldCheck className="w-3 h-3" />
                              Confirmed
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2 text-xs text-[#4A413C]">
                            <div className="flex items-center gap-1.5">
                              <CalendarDays className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>{apt.date}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                              <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                              <span>{apt.timeSlot}</span>
                            </div>
                          </div>
                          <p className="text-xs font-medium text-[#0B3B2E]">
                            {apt.collection}
                          </p>
                          {apt.referenceImageDataUrl && (
                            <div className="flex items-center gap-2 pt-1">
                              <img
                                src={apt.referenceImageDataUrl}
                                alt="Reference upload"
                                className="w-10 h-10 rounded-lg object-cover border border-[#D4AF37]/40"
                              />
                              <span className="text-[10px] text-[#6B615A]">
                                Reference image attached
                              </span>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            {currentUser && (
              <div className="px-6 py-4 border-t border-[#D4AF37]/25 bg-[#F3EDE2] flex items-center justify-between">
                <button
                  onClick={() => {
                    onClose();
                    onOpenBooking();
                  }}
                  className="text-xs uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold hover:text-[#5C1A24] cursor-pointer"
                >
                  + New Visit
                </button>
                <button
                  onClick={onSignOut}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#5C1A24] font-semibold hover:underline cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
