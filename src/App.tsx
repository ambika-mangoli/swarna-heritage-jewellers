import { useEffect, useState } from "react";
import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { LookbookSection } from "./components/LookbookSection";
import { CampaignFilmSection } from "./components/CampaignFilmSection";
import { CatalogSection } from "./components/CatalogSection";
import { TrustStrip } from "./components/TrustStrip";
import { QuickViewModal } from "./components/QuickViewModal";
import { BookingModal } from "./components/BookingModal";
import { AccountDrawer } from "./components/AccountDrawer";
import { StylistChatWidget } from "./components/StylistChatWidget";
import { Footer } from "./components/Footer";
import type { CategoryKey, JewelryItem } from "./data/catalog";
import type { CustomerUser, ShopConfig, StoreAppointment } from "./types/store";

const STORAGE_KEYS = {
  users: "shj_users_v1",
  currentUser: "shj_current_user_v1",
  wishlist: "shj_wishlist_v1",
  appointments: "shj_appointments_v1",
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function deriveShopConfig(shopName: string, area: string): ShopConfig {
  const emailSlug = shopName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 18);
  return {
    shopName,
    area,
    whatsappPhone: "919820012345",
    phoneDisplay: "+91 98200 12345",
    email: `concierge@${emailSlug || "swarnaheritage"}.in`,
  };
}

export function App() {
  // Dynamic Multi-Shop URL Switcher
  const [shop, setShop] = useState<ShopConfig>(() => {
    const params = new URLSearchParams(window.location.search);
    const shopName = params.get("shop")?.trim() || "Swarna Heritage Jewellers";
    const area = params.get("area")?.trim() || "Viman Nagar, Pune";
    return deriveShopConfig(shopName, area);
  });

  useEffect(() => {
    document.title = `${shop.shopName} — ${shop.area} | Luxury Indian Jewelry Showroom`;
  }, [shop.shopName, shop.area]);

  const handleUpdateShopParams = (newShopName: string, newArea: string) => {
    const nextConfig = deriveShopConfig(newShopName, newArea);
    setShop(nextConfig);
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("shop", newShopName);
      url.searchParams.set("area", newArea);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore if running in sandboxed history context
    }
  };

  // Persistent Patron Account, Wishlist & Appointments State
  const [users, setUsers] = useState<CustomerUser[]>(() =>
    readJson<CustomerUser[]>(STORAGE_KEYS.users, [])
  );
  const [currentUser, setCurrentUser] = useState<CustomerUser | null>(() =>
    readJson<CustomerUser | null>(STORAGE_KEYS.currentUser, null)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.wishlist, ["bg-01", "ed-01"])
  );
  const [appointments, setAppointments] = useState<StoreAppointment[]>(() =>
    readJson<StoreAppointment[]>(STORAGE_KEYS.appointments, [])
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch {
      // ignore storage quota errors
    }
  }, [users]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.currentUser,
        JSON.stringify(currentUser)
      );
    } catch {
      // ignore
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.wishlist,
        JSON.stringify(wishlistIds)
      );
    } catch {
      // ignore
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.appointments,
        JSON.stringify(appointments)
      );
    } catch {
      // ignore
    }
  }, [appointments]);

  // Interactive Catalog & Overlay State
  const [activeCategory, setActiveCategory] =
    useState<CategoryKey>("bridal-gold");
  const [quickViewItem, setQuickViewItem] = useState<JewelryItem | null>(null);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPreselectedItem, setBookingPreselectedItem] =
    useState<JewelryItem | null>(null);
  const [accountOpen, setAccountOpen] = useState(false);

  const scrollToCatalogWithCategory = (category: CategoryKey) => {
    setActiveCategory(category);
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleExploreCollections = () => {
    const el = document.getElementById("catalog");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleOpenBooking = (item: JewelryItem | null = null) => {
    setQuickViewItem(null);
    setBookingPreselectedItem(item);
    setBookingOpen(true);
  };

  const handleSaveAppointment = (appointment: StoreAppointment) => {
    setAppointments((prev) => [appointment, ...prev]);
  };

  const handleCreateAccount = (newUser: CustomerUser) => {
    setUsers((prev) => [...prev, newUser]);
    setCurrentUser(newUser);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#1A1614] overflow-x-clip">
        <Navbar
          shop={shop}
          currentUser={currentUser}
          wishlistCount={wishlistIds.length}
          onOpenAccount={() => setAccountOpen(true)}
          onOpenBooking={() => handleOpenBooking(null)}
        />

        <main className="flex-1">
          <HeroSection
            shop={shop}
            onExploreCollections={handleExploreCollections}
            onBookVisit={() => handleOpenBooking(null)}
          />

          <LookbookSection onSelectLook={scrollToCatalogWithCategory} />

          <CampaignFilmSection onSelectCategory={scrollToCatalogWithCategory} />

          <CatalogSection
            activeCategory={activeCategory}
            onChangeCategory={setActiveCategory}
            wishlistIds={wishlistIds}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={(item) => setQuickViewItem(item)}
          />

          <TrustStrip />
        </main>

        <Footer
          shop={shop}
          onSelectCategory={scrollToCatalogWithCategory}
          onOpenBooking={() => handleOpenBooking(null)}
          onUpdateShopParams={handleUpdateShopParams}
        />

        {/* Quick View Modal */}
        <QuickViewModal
          item={quickViewItem}
          shop={shop}
          isWishlisted={
            quickViewItem ? wishlistIds.includes(quickViewItem.id) : false
          }
          onClose={() => setQuickViewItem(null)}
          onToggleWishlist={handleToggleWishlist}
          onBookViewing={(item) => handleOpenBooking(item)}
        />

        {/* Private Showroom Visit Booking Modal + VIP Pass */}
        <BookingModal
          open={bookingOpen}
          shop={shop}
          currentUser={currentUser}
          preselectedItem={bookingPreselectedItem}
          onClose={() => setBookingOpen(false)}
          onSaveAppointment={handleSaveAppointment}
        />

        {/* Customer Account & Wishlist Slide-Out Drawer */}
        <AccountDrawer
          open={accountOpen}
          shop={shop}
          currentUser={currentUser}
          users={users}
          wishlistIds={wishlistIds}
          appointments={appointments}
          onClose={() => setAccountOpen(false)}
          onSignIn={(user) => setCurrentUser(user)}
          onCreateAccount={handleCreateAccount}
          onSignOut={() => setCurrentUser(null)}
          onRemoveWishlist={(id) =>
            setWishlistIds((prev) => prev.filter((x) => x !== id))
          }
          onQuickView={(item) => {
            setAccountOpen(false);
            setQuickViewItem(item);
          }}
          onOpenBooking={() => handleOpenBooking(null)}
        />

        {/* Floating WhatsApp & Pulsing AI Bridal Stylist Chat */}
        <StylistChatWidget
          shop={shop}
          onSelectCategory={scrollToCatalogWithCategory}
          onOpenBooking={() => handleOpenBooking(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
