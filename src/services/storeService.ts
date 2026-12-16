import { supabase } from "../lib/supabase";

export async function fetchLiveStoreData(shopSlug = "swarna-heritage") {
  const { data: shop } = await supabase
    .from("shops")
    .select("*")
    .eq("shop_slug", shopSlug)
    .single();

  if (!shop) return null;

  const [{ data: products }, { data: knowledge }] = await Promise.all([
    supabase.from("products").select("*").eq("shop_id", shop.id),
    supabase.from("shop_knowledge").select("topic, content").eq("shop_id", shop.id),
  ]);

  return {
    shop,
    products: products || [],
    knowledge: knowledge || [],
  };
}

export async function saveCustomerBookingToSupabase(booking: {
  shop_slug?: string;
  booking_code: string;
  customer_name: string;
  customer_phone: string;
  visit_date: string;
  time_slot: string;
  interest_category?: string;
  notes?: string;
}) {
  const slug = booking.shop_slug || "swarna-heritage";

  // Look up the shop's UUID from shops table
  let { data: shop } = await supabase
    .from("shops")
    .select("id")
    .eq("shop_slug", slug)
    .maybeSingle();

  if (!shop) {
    const fallback = await supabase.from("shops").select("id").limit(1).maybeSingle();
    shop = fallback.data;
  }

  if (!shop?.id) {
    throw new Error("No showroom record found in Supabase 'shops' table.");
  }

  const { error } = await supabase.from("bookings").insert([
    {
      shop_id: shop.id,
      booking_code: booking.booking_code,
      customer_name: booking.customer_name,
      customer_phone: booking.customer_phone,
      visit_date: booking.visit_date,
      time_slot: booking.time_slot,
      interest_category: booking.interest_category || null,
      notes: booking.notes || null,
    },
  ]);

  if (error) throw error;
}
