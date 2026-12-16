export interface ShopConfig {
  shopName: string;
  area: string;
  whatsappPhone: string;
  phoneDisplay: string;
  email: string;
}

export interface CustomerUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  passwordHash: string; // simple localStorage demo storage
  joinedAt: string;
  tier: "Royal Heritage Member" | "Atelier VIP Guest";
}

export interface StoreAppointment {
  id: string; // VIP Booking ID e.g. SHJ-4821
  createdAt: string;
  customerName: string;
  whatsapp: string;
  date: string;
  timeSlot: string;
  collection: string;
  notes: string;
  referenceImageDataUrl?: string;
  shopName: string;
  area: string;
  itemName?: string;
}

export interface AuthState {
  currentUser: CustomerUser | null;
  users: CustomerUser[];
  wishlistIds: string[];
  appointments: StoreAppointment[];
}
