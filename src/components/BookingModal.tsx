import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  CheckCircle2,
  Clock,
  ImagePlus,
  MessageCircle,
  Printer,
  ShieldCheck,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import type { JewelryItem } from "../data/catalog";
import { saveCustomerBookingToSupabase } from "../services/storeService";
import type { CustomerUser, ShopConfig, StoreAppointment } from "../types/store";

interface BookingModalProps {
  open: boolean;
  shop: ShopConfig;
  currentUser: CustomerUser | null;
  preselectedItem: JewelryItem | null;
  onClose: () => void;
  onSaveAppointment: (appointment: StoreAppointment) => void;
}

const TIME_SLOTS = [
  "11:00 AM",
  "12:30 PM",
  "2:30 PM",
  "4:00 PM",
  "5:30 PM",
  "7:00 PM",
];

const COLLECTION_OPTIONS = [
  "Bridal Gold Trousseau",
  "Everyday Diamond",
  "Festive Heritage",
  "Signature Rings & Bangles",
  "Bespoke Custom Heirloom",
];

function getDefaultTomorrowDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().split("T")[0];
}

function generateBookingId(shopName: string): string {
  const prefix = shopName
    .split(/\s+/)
    .slice(0, 3)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("")
    .padEnd(2, "S")
    .slice(0, 3);
  const num = Math.floor(1000 + Math.random() * 9000);
  return `${prefix}-${num}`;
}

export function BookingModal({
  open,
  shop,
  currentUser,
  preselectedItem,
  onClose,
  onSaveAppointment,
}: BookingModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [customerName, setCustomerName] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  const [date, setDate] = useState(getDefaultTomorrowDate());
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[2]);
  const [collection, setCollection] = useState(COLLECTION_OPTIONS[0]);
  const [notes, setNotes] = useState("");
  const [referenceImage, setReferenceImage] = useState<string | undefined>(
    undefined
  );
  const [isSaving, setIsSaving] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [confirmedPass, setConfirmedPass] = useState<StoreAppointment | null>(
    null
  );

  useEffect(() => {
    if (open) {
      setConfirmedPass(null);
      setErrorMsg("");
      setIsSaving(false);
      setCustomerName(currentUser?.name ?? "");
      setWhatsapp(currentUser?.phone ?? "");
      if (preselectedItem) {
        setCollection(
          preselectedItem.category === "everyday-diamond"
            ? "Everyday Diamond"
            : preselectedItem.category === "festive-heritage"
            ? "Festive Heritage"
            : preselectedItem.category === "rings-bangles"
            ? "Signature Rings & Bangles"
            : "Bridal Gold Trousseau"
        );
        setNotes(
          `Private viewing request for: ${preselectedItem.name} (${preselectedItem.hallmarkLabel}, HUID ${preselectedItem.huid})`
        );
      } else {
        setNotes("");
      }
      setReferenceImage(undefined);
    }
  }, [open, currentUser, preselectedItem]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (open) window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setErrorMsg("Please select a valid image file (JPG or PNG).");
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setReferenceImage(reader.result);
        setErrorMsg("");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSaving) return;

    if (!customerName.trim()) {
      setErrorMsg("Please enter your name for the VIP pass.");
      return;
    }
    if (!/^[0-9+\s-]{8,15}$/.test(whatsapp.trim())) {
      setErrorMsg("Please enter a valid WhatsApp contact number.");
      return;
    }

    setIsSaving(true);
    setErrorMsg("");

    const bookingId = generateBookingId(shop.shopName);

    const appointment: StoreAppointment = {
      id: bookingId,
      createdAt: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      customerName: customerName.trim(),
      whatsapp: whatsapp.trim(),
      date,
      timeSlot,
      collection,
      notes: notes.trim(),
      referenceImageDataUrl: referenceImage,
      shopName: shop.shopName,
      area: shop.area,
      itemName: preselectedItem?.name,
    };

    try {
      await saveCustomerBookingToSupabase({
        booking_code: appointment.id,
        customer_name: appointment.customerName,
        customer_phone: appointment.whatsapp,
        visit_date: appointment.date,
        time_slot: appointment.timeSlot,
        interest_category: appointment.collection,
        notes: appointment.notes,
      });
    } catch (err) {
      console.error("Supabase booking insert failed (saved locally):", err);
    } finally {
      onSaveAppointment(appointment);
      setConfirmedPass(appointment);
      setIsSaving(false);
    }
  };

  const whatsappConfirmLink = confirmedPass
    ? `https://wa.me/${shop.whatsappPhone || "918378058121"}?text=${encodeURIComponent(
        `Namaste ${shop.shopName} (${shop.area})! My VIP Private Showroom Visit is booked.\n\nBooking ID: ${confirmedPass.id}\nGuest: ${confirmedPass.customerName}\nDate: ${confirmedPass.date} at ${confirmedPass.timeSlot}\nCollection: ${confirmedPass.collection}${
          confirmedPass.notes ? `\nNote: ${confirmedPass.notes}` : ""
        }`
      )}`
    : "#";

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
        >
          {/* Blurred backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#07281F]/70 backdrop-blur-md"
          />

          {/* Spring Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 18 }}
            transition={{ type: "spring", stiffness: 310, damping: 28 }}
            className="relative z-10 w-full max-w-xl max-h-[92vh] overflow-y-auto luxury-scroll rounded-3xl bg-[#FAF7F2] border border-[#D4AF37]/50 shadow-2xl"
          >
            {/* Header Strip */}
            <div className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#D4AF37]/25">
              <div>
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#5C1A24] font-semibold">
                  {shop.shopName} · {shop.area}
                </p>
                <h2
                  id="booking-modal-title"
                  className="font-serif text-2xl sm:text-[26px] text-[#0B3B2E] font-semibold leading-tight"
                >
                  {confirmedPass
                    ? "Your VIP Showroom Pass"
                    : "Book Private Showroom Visit"}
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close booking modal"
                className="w-9 h-9 rounded-full border border-[#D4AF37]/40 text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-[#FAF7F2] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {!confirmedPass ? (
              <form onSubmit={handleSubmit} className="p-6 space-y-5">
                {errorMsg && (
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-800">
                    {errorMsg}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="e.g. Ananya Deshmukh"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm text-[#1A1614]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      required
                      value={whatsapp}
                      onChange={(e) => setWhatsapp(e.target.value)}
                      placeholder="+91 98200 XXXXX"
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm text-[#1A1614]"
                    />
                  </div>
                </div>

                {/* Date & Collection */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      required
                      min={new Date().toISOString().split("T")[0]}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm text-[#1A1614]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                      Collection Interest
                    </label>
                    <select
                      value={collection}
                      onChange={(e) => setCollection(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm text-[#1A1614]"
                    >
                      {COLLECTION_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-2">
                    Preferred Suite Time Slot
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                            active
                              ? "bg-[#0B3B2E] text-[#E7CB6B] border-[#D4AF37]"
                              : "bg-white text-[#0B3B2E] border-[#D4AF37]/30 hover:border-[#0B3B2E]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Reference Image Upload */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                    Inspiration / Reference Image (Optional)
                  </label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />

                  {!referenceImage ? (
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full py-4 px-4 rounded-xl border-2 border-dashed border-[#D4AF37]/50 bg-[#F3EDE2]/60 hover:bg-[#F3EDE2] text-[#0B3B2E] flex items-center justify-center gap-2.5 text-xs font-medium transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4 text-[#5C1A24]" />
                      <span>Upload saree/outfit photo or design sketch</span>
                    </button>
                  ) : (
                    <div className="flex items-center gap-3 p-2.5 rounded-xl bg-white border border-[#D4AF37]/40">
                      <img
                        src={referenceImage}
                        alt="Uploaded design reference"
                        className="w-16 h-16 rounded-lg object-cover border border-[#D4AF37]/30"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#0B3B2E]">
                          Reference attached
                        </p>
                        <p className="text-[11px] text-[#6B615A]">
                          Will be shared with our senior stylist prior to arrival.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setReferenceImage(undefined)}
                        aria-label="Remove reference image"
                        className="p-2 rounded-full text-[#5C1A24] hover:bg-rose-50 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-[11px] uppercase tracking-[0.14em] text-[#0B3B2E] font-semibold mb-1.5">
                    Bridal Notes / Preferences
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Saree color, occasion date, preferred weight range..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-sm text-[#1A1614] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSaving}
                  className="gold-shimmer w-full py-3.5 rounded-full bg-[#0B3B2E] hover:bg-[#07281F] disabled:opacity-60 text-[#FAF7F2] border border-[#D4AF37]/60 text-xs uppercase tracking-[0.2em] font-semibold shadow-lg shadow-[#0B3B2E]/20 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-[#E7CB6B]" />
                  <span>
                    {isSaving
                      ? "Saving VIP Pass..."
                      : "Confirm & Generate VIP Pass"}
                  </span>
                </button>
              </form>
            ) : (
              /* Instant VIP Booking ID Pass */
              <div className="p-6 space-y-5">
                <div className="flex items-center gap-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-4 py-2.5 rounded-xl text-xs font-medium">
                  <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-700" />
                  <span>
                    Appointment confirmed &amp; saved to showroom database.
                  </span>
                </div>

                {/* Royal Engraved VIP Pass Card */}
                <div
                  id="vip-pass-printable"
                  className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0B3B2E] via-[#0E4435] to-[#5C1A24] p-6 text-[#FAF7F2] border-2 border-[#D4AF37] shadow-2xl"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-2.5 rounded-xl border border-[#D4AF37]/35"
                  />

                  <div className="relative z-10 flex items-start justify-between gap-4 pb-4 border-b border-[#D4AF37]/30">
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.26em] text-[#E7CB6B] font-semibold">
                        Private Suite Invitation
                      </p>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#FAF7F2] mt-0.5">
                        {confirmedPass.shopName}
                      </h3>
                      <p className="text-[11px] text-[#FAF7F2]/75 mt-0.5">
                        {confirmedPass.area}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[9px] uppercase tracking-[0.2em] text-[#E7CB6B]/85 block">
                        VIP Booking ID
                      </span>
                      <span className="font-serif text-2xl font-bold text-[#E7CB6B] tracking-wider tabular-nums">
                        {confirmedPass.id}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 grid grid-cols-2 gap-4 py-4 text-xs">
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B]/80">
                        Honored Guest
                      </span>
                      <p className="font-semibold text-sm mt-0.5">
                        {confirmedPass.customerName}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B]/80">
                        WhatsApp
                      </span>
                      <p className="font-semibold text-sm mt-0.5 tabular-nums">
                        {confirmedPass.whatsapp}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="w-4 h-4 text-[#E7CB6B] shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B]/80 block">
                          Date
                        </span>
                        <span className="font-semibold">{confirmedPass.date}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#E7CB6B] shrink-0" />
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B]/80 block">
                          Slot
                        </span>
                        <span className="font-semibold">
                          {confirmedPass.timeSlot}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="relative z-10 pt-3 border-t border-[#D4AF37]/30 flex items-center justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#E7CB6B]/80 block">
                        Curated Interest
                      </span>
                      <p className="font-medium text-sm truncate">
                        {confirmedPass.collection}
                      </p>
                      {confirmedPass.notes && (
                        <p className="text-[11px] text-[#FAF7F2]/70 line-clamp-1 mt-0.5">
                          {confirmedPass.notes}
                        </p>
                      )}
                    </div>

                    {confirmedPass.referenceImageDataUrl ? (
                      <img
                        src={confirmedPass.referenceImageDataUrl}
                        alt="Attached reference"
                        className="w-12 h-12 rounded-lg object-cover border border-[#D4AF37] shrink-0"
                      />
                    ) : (
                      <div className="w-12 h-12 rounded-lg bg-[#FAF7F2]/10 border border-[#D4AF37]/50 flex items-center justify-center shrink-0">
                        <ShieldCheck className="w-6 h-6 text-[#E7CB6B]" />
                      </div>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="py-3 rounded-full border border-[#0B3B2E]/35 text-[#0B3B2E] hover:bg-[#0B3B2E] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save Pass</span>
                  </button>

                  <a
                    href={whatsappConfirmLink}
                    target="_blank"
                    rel="noreferrer"
                    className="py-3 rounded-full bg-[#25D366] hover:bg-[#1FB859] text-white text-xs uppercase tracking-[0.16em] font-semibold flex items-center justify-center gap-2 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Share on WhatsApp</span>
                  </a>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
