import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  CalendarDays,
  MessageCircle,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import type { CategoryKey } from "../data/catalog";
import type { ShopConfig } from "../types/store";
import { fetchLiveStoreData } from "../services/storeService";

interface StylistChatWidgetProps {
  shop: ShopConfig;
  onSelectCategory: (cat: CategoryKey) => void;
  onOpenBooking: () => void;
}

interface ChatMessage {
  id: string;
  sender: "stylist" | "user";
  text: string;
  action?: { label: string; type: "book" | "category"; category?: CategoryKey };
}

interface LiveProductItem {
  name: string;
  category: string;
  karat: string;
  weight_grams: number;
  price_inr: number;
  in_stock: boolean;
  description?: string;
}

interface LiveStoreContextData {
  promptBlock: string;
  goldRate22k?: number;
  goldRate18k?: number;
  whatsappPhone?: string;
  products?: LiveProductItem[];
}

const DEFAULT_WHATSAPP_PHONE = "918378058121";

const QUICK_PROMPTS = [
  "Bridal set for yellow silk saree",
  "Today's 22K & 18K gold rate",
  "Everyday diamond gift under ₹1.5L",
  "How does BIS 916 HUID work?",
];

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function resolveWhatsAppPhone(dbPhone?: string): string {
  if (typeof window !== "undefined") {
    const urlPhone = new URLSearchParams(window.location.search).get("phone");
    if (urlPhone) {
      const cleaned = urlPhone.replace(/\D/g, "");
      if (cleaned.length >= 10) {
        return cleaned.length === 10 ? `91${cleaned}` : cleaned;
      }
    }
  }

  if (dbPhone) {
    const cleaned = dbPhone.replace(/\D/g, "");
    if (cleaned.length >= 10) {
      return cleaned.length === 10 ? `91${cleaned}` : cleaned;
    }
  }

  return DEFAULT_WHATSAPP_PHONE;
}

function resolveShopSlug(): string {
  if (typeof window !== "undefined") {
    const slug = new URLSearchParams(window.location.search).get("shopSlug");
    if (slug?.trim()) return slug.trim();
  }
  return "swarna-heritage";
}

function inferSuggestedAction(
  query: string,
  replyText: string
): ChatMessage["action"] | undefined {
  const combined = `${query} ${replyText}`.toLowerCase();

  if (
    combined.includes("book") ||
    combined.includes("visit") ||
    combined.includes("appointment") ||
    combined.includes("viewing") ||
    combined.includes("slot")
  ) {
    return { label: "Book Private Store Visit", type: "book" };
  }
  if (
    combined.includes("diamond") ||
    combined.includes("solitaire") ||
    combined.includes("platinum") ||
    combined.includes("daily")
  ) {
    return {
      label: "Shop Everyday Diamond",
      type: "category",
      category: "everyday-diamond",
    };
  }
  if (
    combined.includes("bangle") ||
    combined.includes("kada") ||
    combined.includes("ring")
  ) {
    return {
      label: "Explore Rings & Bangles",
      type: "category",
      category: "rings-bangles",
    };
  }
  if (
    combined.includes("festive") ||
    combined.includes("heritage") ||
    combined.includes("jhumka") ||
    combined.includes("meenakari")
  ) {
    return {
      label: "Explore Festive Heritage",
      type: "category",
      category: "festive-heritage",
    };
  }
  if (
    combined.includes("bridal") ||
    combined.includes("saree") ||
    combined.includes("lehenga") ||
    combined.includes("polki") ||
    combined.includes("choker") ||
    combined.includes("gold")
  ) {
    return {
      label: "View Bridal Gold Collection",
      type: "category",
      category: "bridal-gold",
    };
  }
  return undefined;
}

function buildFallbackReply(
  query: string,
  shop: ShopConfig,
  liveData?: LiveStoreContextData | null
): Omit<ChatMessage, "id" | "sender"> {
  const q = query.toLowerCase().trim();
  const rate22k = liveData?.goldRate22k
    ? `₹${Number(liveData.goldRate22k).toLocaleString("en-IN")}`
    : "₹7,245";
  const rate18k = liveData?.goldRate18k
    ? `₹${Number(liveData.goldRate18k).toLocaleString("en-IN")}`
    : "₹5,928";

  // Check live Supabase products first so database items always take priority
  if (liveData?.products?.length) {
    const matchedProducts = liveData.products.filter((p) => {
      const keywords = `${p.name} ${p.category}`
        .toLowerCase()
        .split(/[\s-]+/)
        .filter((w) => w.length > 3);
      return keywords.some((word) => q.includes(word));
    });

    if (matchedProducts.length > 0) {
      const lines = matchedProducts
        .map(
          (p) =>
            `• **${p.name}** (${p.karat}, ${p.weight_grams}g): **₹${Number(
              p.price_inr
            ).toLocaleString("en-IN")}** — ${
              p.in_stock ? "In Stock" : "Available on Made-to-Order"
            }`
        )
        .join("\n");

      return {
        text: `Here are the live showroom details at **${shop.shopName}**:\n${lines}`,
        action: {
          label: "Book Private Viewing",
          type: "book",
        },
      };
    }
  }

  if (/^(hi|hii|hello|hey|namaste|namaskar)\b/.test(q)) {
    return {
      text: `Namaste! Welcome to **${shop.shopName}** (${shop.area}). Tell me your saree or outfit color, occasion, or budget—and I'll curate matching 22K gold, Kundan polki, or 18K GIA diamond pieces for you.`,
      action: {
        label: "View Bridal Gold Collection",
        type: "category",
        category: "bridal-gold",
      },
    };
  }

  if (
    q.includes("rate") ||
    q.includes("gold") ||
    q.includes("price") ||
    q.includes("22k")
  ) {
    return {
      text: `Today's live bullion rates at ${shop.shopName} (${shop.area}) are:\n• 22K Gold (916 BIS): ${rate22k} / g\n• 18K Gold (750 BIS): ${rate18k} / g\n\nFinal showroom invoices reflect live spot rates at billing with complete weight transparency.`,
      action: {
        label: "Explore Bridal Gold",
        type: "category",
        category: "bridal-gold",
      },
    };
  }

  if (q.includes("yellow") || q.includes("haldi") || q.includes("mustard")) {
    return {
      text: `For a radiant yellow or haldi silk saree, our stylists recommend contrasting warm gold with deep **Zambian emerald drops or uncut Syndicate polki**—such as our **Maharani Padmavati Polki Choker** (22K) or **18K Diamond-Emerald Fusion Set**—so the jewelry stands out effortlessly against bright yellow tones.`,
      action: {
        label: "View Bridal Gold Collection",
        type: "category",
        category: "bridal-gold",
      },
    };
  }

  if (
    q.includes("red") ||
    q.includes("maroon") ||
    q.includes("burgundy") ||
    q.includes("green") ||
    q.includes("emerald") ||
    q.includes("pink") ||
    q.includes("pastel")
  ) {
    return {
      text: `For rich crimson, emerald, or pastel bridal silks, layering our **Maharani Padmavati Polki Choker** (22K) with the **Suryakanta Layered Rani Haar** creates balanced neckline framing—or opt for **18K EF-VVS Diamond & Zambian Emerald** drops for a lighter contemporary reception look.`,
      action: {
        label: "View Bridal Gold Collection",
        type: "category",
        category: "bridal-gold",
      },
    };
  }

  if (
    q.includes("bridal") ||
    q.includes("saree") ||
    q.includes("lehenga") ||
    q.includes("wedding") ||
    q.includes("matching")
  ) {
    return {
      text: `We curate bespoke pairings for every saree palette at ${shop.shopName}—from 22K antique temple gold and Kundan polki chokers to 18K diamond-emerald fusion sets. Share your saree color or budget, and I'll suggest the ideal match!`,
      action: {
        label: "View Bridal Gold Collection",
        type: "category",
        category: "bridal-gold",
      },
    };
  }

  if (
    q.includes("diamond") ||
    q.includes("gift") ||
    q.includes("daily") ||
    q.includes("everyday") ||
    q.includes("1.5") ||
    q.includes("mangalsutra")
  ) {
    return {
      text: `For effortless daily luxury under ₹1.5L, explore:\n• **Lumiere Solitaire Drop Pendant** (18K GIA, ₹1,18,000)\n• **Mira Geometric Pave Studs** (18K EF-VVS, ₹82,000)\n• **Tara Delicate Mangalsutra Lariat** (18K, ₹94,000)\nAll include full GIA/IGI certification.`,
      action: {
        label: "Shop Everyday Diamond",
        type: "category",
        category: "everyday-diamond",
      },
    };
  }

  if (
    q.includes("bis") ||
    q.includes("huid") ||
    q.includes("hallmark") ||
    q.includes("purity")
  ) {
    return {
      text: `Every gold ornament at ${shop.shopName} is **BIS 916 (22K) or 750 (18K) Hallmarked** with a unique laser-etched 6-digit HUID code. You can verify purity, assaying center, and jeweler registration directly inside the official BIS Care app during your visit.`,
      action: { label: "Book Private Inspection", type: "book" },
    };
  }

  if (
    q.includes("visit") ||
    q.includes("book") ||
    q.includes("appointment") ||
    q.includes("timing")
  ) {
    return {
      text: `We would be honored to host you in our private bridal viewing suite at **${shop.area}** (11:00 AM – 8:00 PM). You can also upload a saree or design inspiration photo to receive an instant VIP Booking ID Pass.`,
      action: { label: "Book Private Store Visit", type: "book" },
    };
  }

  if (q.includes("bangle") || q.includes("kada") || q.includes("ring")) {
    return {
      text: `Our **Gajendra Carved Antique Gold Kada Pair** (62.4g, 22K) pairs royally with the **Empress Emerald-Cut Solitaire Ring** (2.40ct Zambian Emerald). Both feature comfort-fit inner rims crafted for silk draping.`,
      action: {
        label: "Explore Rings & Bangles",
        type: "category",
        category: "rings-bangles",
      },
    };
  }

  return {
    text: `Our master stylists at ${shop.shopName} (${shop.area}) can guide you across Bridal Kundan Polki, GIA Everyday Diamonds, Festive Meenakari, or custom heirloom remodeling. Would you like to book a private salon consultation?`,
    action: { label: "Book Private Store Visit", type: "book" },
  };
}

async function fetchGeminiReply(
  history: ChatMessage[],
  latestUserText: string,
  shop: ShopConfig,
  liveData?: LiveStoreContextData | null
): Promise<Omit<ChatMessage, "id" | "sender">> {
  const apiKey = (
    import.meta as ImportMeta & { env?: Record<string, string | undefined> }
  ).env?.VITE_GEMINI_API_KEY?.trim();

  if (!apiKey) {
    console.warn("VITE_GEMINI_API_KEY is missing in .env");
    return buildFallbackReply(latestUserText, shop, liveData);
  }

  const databaseSection = liveData?.promptBlock
    ? `\n\n${liveData.promptBlock}`
    : `\n- Indicative 22K gold rate (~₹7,245/g) & 18K rate (~₹5,928/g), BIS 916 & 750 HUID hallmarking, transparent making charges starting from 8%, and 100% old gold exchange value.`;

  const systemInstruction = `You are a warm, knowledgeable, luxury AI Bridal & Jewelry Stylist at "${shop.shopName}" located in "${shop.area}".
Your role:
- Give tailored jewelry recommendations (22K gold, Kundan/Polki, 18K GIA/IGI diamonds, platinum, emerald/ruby fusion) matched to the customer's exact saree/outfit color, occasion, and budget in ₹.
- Always prioritize and quote the exact live showroom rates, products, prices, stock availability, and policies provided in the Live Showroom Database below.${databaseSection}
- Remember the earlier messages in the conversation so follow-up answers stay directly relevant.
- Keep responses concise (2–4 short sentences or crisp bullet points), use **bold** for key jewelry names, and reply in the exact language the customer uses (English, Hindi, or Marathi).`;

  const contents = [
    ...history
      .filter((m) => m.id !== "welcome")
      .slice(-8)
      .map((m) => ({
        role: m.sender === "user" ? "user" : "model",
        parts: [{ text: m.text }],
      })),
    {
      role: "user",
      parts: [{ text: latestUserText }],
    },
  ];

 const models = ["gemini-3.5-flash-lite", "gemini-3.5-flash"];

  let lastError = "";

  for (const model of models) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: {
              parts: [{ text: systemInstruction }],
            },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 280,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const replyText: string | undefined =
          data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();

        if (replyText) {
          return {
            text: replyText,
            action: inferSuggestedAction(latestUserText, replyText),
          };
        }
      } else {
        const errBody = await response.text();
        lastError = `${model} (${response.status}): ${errBody}`;
        if ((response.status === 429 || response.status === 503) && attempt === 0) {
          await sleep(1500);
          continue;
        }
      }
      break;
    }
  }

  throw new Error(lastError || "All Gemini models failed");
}

export function StylistChatWidget({
  shop,
  onSelectCategory,
  onOpenBooking,
}: StylistChatWidgetProps) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [liveStoreData, setLiveStoreData] =
    useState<LiveStoreContextData | null>(null);
  const scrollEndRef = useRef<HTMLDivElement>(null);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      sender: "stylist",
      text: `Namaste! I'm your AI Bridal & Jewelry Stylist at **${shop.shopName}**, ${shop.area}. Ask me about bridal saree pairings, today's 22K/18K gold rates, BIS HUID certification, or private viewing slots.`,
    },
  ]);

  // Fetch live showroom data (gold rates, catalog stock, policies) from Supabase
  useEffect(() => {
    let active = true;

    async function loadStoreContext() {
      try {
        const store = await fetchLiveStoreData(resolveShopSlug());
        if (!active || !store) return;

        const { shop: dbShop, products, knowledge } = store;
        const typedProducts = (products || []) as LiveProductItem[];

        const productLines = typedProducts
          .map(
            (p) =>
              `- ${p.name} (${p.category}): ${p.karat}, Weight: ${
                p.weight_grams
              }g, Price: ₹${Number(p.price_inr).toLocaleString(
                "en-IN"
              )}, Status: ${p.in_stock ? "In Stock" : "Made to Order"}${
                p.description ? ` — ${p.description}` : ""
              }`
          )
          .join("\n");

        const policyLines = knowledge
          .map(
            (k: { topic: string; content: string }) =>
              `- ${k.topic}: ${k.content}`
          )
          .join("\n");

        const promptBlock = `LIVE SHOWROOM DATABASE (Authoritative real-time figures):
- Showroom Name: ${dbShop.shop_name} (${dbShop.area})
- Today's Live 22K Gold Rate: ₹${Number(dbShop.gold_rate_22k).toLocaleString("en-IN")} per gram
- Today's Live 18K Gold Rate: ${
          dbShop.gold_rate_18k
            ? `₹${Number(dbShop.gold_rate_18k).toLocaleString("en-IN")} per gram`
            : "₹5,928 per gram"
        }
- WhatsApp Concierge: ${dbShop.whatsapp_phone || DEFAULT_WHATSAPP_PHONE}

CURRENT CATALOG & STOCK:
${productLines || "Standard bridal gold and diamond collections available."}

SHOWROOM POLICIES & KNOWLEDGE BASE:
${policyLines || "BIS 916/750 Hallmarked with 6-digit HUID code."}`;

        setLiveStoreData({
          promptBlock,
          goldRate22k: dbShop.gold_rate_22k,
          goldRate18k: dbShop.gold_rate_18k,
          whatsappPhone: dbShop.whatsapp_phone,
          products: typedProducts,
        });
      } catch (err) {
        console.warn("Using default showroom knowledge (Supabase sync skipped):", err);
      }
    }

    loadStoreContext();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((m) =>
        m.id === "welcome"
          ? {
              ...m,
              text: `Namaste! I'm your AI Bridal & Jewelry Stylist at **${shop.shopName}**, ${shop.area}. Ask me about bridal saree pairings, today's 22K/18K gold rates, BIS HUID certification, or private viewing slots.`,
            }
          : m
      )
    );
  }, [shop.shopName, shop.area]);

  useEffect(() => {
    scrollEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, open]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: "user",
      text: trimmed,
    };

    const currentHistory = [...messages, userMsg];
    setMessages(currentHistory);
    setInput("");
    setIsTyping(true);

    try {
      const reply = await fetchGeminiReply(
        messages,
        trimmed,
        shop,
        liveStoreData
      );
      const botMsg: ChatMessage = {
        id: `s-${Date.now() + 1}`,
        sender: "stylist",
        ...reply,
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error("Gemini Stylist Error:", err);
      const fallback = buildFallbackReply(trimmed, shop, liveStoreData);
      const botMsg: ChatMessage = {
        id: `s-${Date.now() + 1}`,
        sender: "stylist",
        ...fallback,
      };
      setMessages((prev) => [...prev, botMsg]);
    } finally {
      setIsTyping(false);
    }
  };

  const activePhone = resolveWhatsAppPhone(liveStoreData?.whatsappPhone);
  const whatsappUrl = `https://wa.me/${activePhone}?text=${encodeURIComponent(
    `Namaste ${shop.shopName} (${shop.area})! I would love to speak with your showroom concierge regarding your jewelry collections.`
  )}`;

  const renderFormatted = (txt: string) => {
    const parts = txt.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <strong key={i} className="font-semibold text-[#0B3B2E]">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={i}>{part}</span>;
    });
  };

  return (
    <>
      {/* Floating WhatsApp Button (Bottom Left) */}
      <motion.a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.6 }}
        aria-label="Chat on WhatsApp"
        className="fixed bottom-5 left-4 sm:bottom-6 sm:left-6 z-40 inline-flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-[#0B3B2E] text-[#FAF7F2] border border-[#25D366]/65 shadow-xl shadow-[#0B3B2E]/25 hover:bg-[#25D366] hover:text-white transition-all duration-300 group"
      >
        <span className="w-7 h-7 rounded-full bg-[#25D366] text-white flex items-center justify-center shrink-0 group-hover:bg-white group-hover:text-[#25D366] transition-colors">
          <MessageCircle className="w-4 h-4 fill-current" />
        </span>
        <span className="hidden sm:inline text-xs font-semibold tracking-wide">
          WhatsApp
        </span>
      </motion.a>

      {/* Bottom-Right AI Stylist Floating Trigger with Subtle Pulse Ring */}
      <div className="fixed bottom-5 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end">
        <AnimatePresence>
          {open && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20, transformOrigin: "bottom right" }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 16 }}
              transition={{ type: "spring", stiffness: 320, damping: 28 }}
              className="mb-3 w-[calc(100vw-2rem)] sm:w-[375px] h-[490px] max-h-[72vh] rounded-3xl overflow-hidden bg-[#FAF7F2] border border-[#D4AF37]/55 shadow-2xl shadow-[#07281F]/35 flex flex-col"
              role="dialog"
              aria-label="AI Bridal and Jewelry Stylist"
            >
              {/* Chat Header */}
              <div className="px-5 py-4 bg-gradient-to-r from-[#0B3B2E] to-[#5C1A24] text-[#FAF7F2] border-b border-[#D4AF37]/40 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-full bg-[#D4AF37] text-[#0B3B2E] flex items-center justify-center shrink-0 shadow-sm">
                    <Sparkles className="w-4.5 h-4.5" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-serif text-lg font-semibold leading-tight truncate">
                      Bridal &amp; Jewelry Stylist
                    </p>
                    <p className="text-[10px] uppercase tracking-[0.16em] text-[#E7CB6B] truncate">
                      {shop.shopName}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setOpen(false)}
                  aria-label="Close Stylist Chat"
                  className="p-1.5 rounded-full hover:bg-white/15 text-[#E7CB6B] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto luxury-scroll p-4 space-y-3 bg-[#FAF7F2]">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === "user" ? "items-end" : "items-start"
                    }`}
                  >
                    <div
                      className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed whitespace-pre-line ${
                        msg.sender === "user"
                          ? "bg-[#0B3B2E] text-[#FAF7F2] rounded-br-sm"
                          : "bg-white text-[#3B332E] border border-[#D4AF37]/30 rounded-bl-sm shadow-xs"
                      }`}
                    >
                      {msg.sender === "stylist"
                        ? renderFormatted(msg.text)
                        : msg.text}
                    </div>

                    {msg.action && (
                      <button
                        type="button"
                        onClick={() => {
                          setOpen(false);
                          if (msg.action?.type === "book") {
                            onOpenBooking();
                          } else if (msg.action?.category) {
                            onSelectCategory(msg.action.category);
                          }
                        }}
                        className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EDE2] hover:bg-[#D4AF37] text-[#0B3B2E] border border-[#D4AF37]/45 text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        <CalendarDays className="w-3 h-3" />
                        <span>{msg.action.label}</span>
                      </button>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-start">
                    <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-white text-[#3B332E] border border-[#D4AF37]/30 text-xs italic shadow-xs">
                      Curating stylist recommendation...
                    </div>
                  </div>
                )}

                <div ref={scrollEndRef} />
              </div>

              {/* Quick Suggestions */}
              <div className="px-3 py-2 bg-[#F3EDE2] border-t border-[#D4AF37]/20 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {QUICK_PROMPTS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={isTyping}
                    onClick={() => sendMessage(q)}
                    className="shrink-0 px-2.5 py-1 rounded-full bg-white hover:bg-[#0B3B2E] hover:text-[#E7CB6B] disabled:opacity-50 text-[#0B3B2E] border border-[#D4AF37]/35 text-[10px] font-medium transition-colors cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>

              {/* Input Box */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  sendMessage(input);
                }}
                className="p-3 bg-white border-t border-[#D4AF37]/25 flex items-center gap-2"
              >
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isTyping}
                  placeholder="Ask styling, gold rates, or booking..."
                  className="flex-1 px-3.5 py-2 rounded-full bg-[#FAF7F2] border border-[#D4AF37]/35 focus:border-[#0B3B2E] focus:outline-none text-xs text-[#1A1614] disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={isTyping || !input.trim()}
                  aria-label="Send message"
                  className="w-9 h-9 rounded-full bg-[#0B3B2E] hover:bg-[#5C1A24] disabled:opacity-50 text-[#E7CB6B] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Floating Trigger Button + Subtle Pulse Ring */}
        <div className="relative">
          {!open && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -inset-1 rounded-full border-2 border-[#D4AF37] animate-pulse-ring-gold"
            />
          )}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="gold-shimmer relative z-10 inline-flex items-center gap-2.5 pl-3.5 pr-4 sm:pr-5 py-3 rounded-full bg-[#0B3B2E] hover:bg-[#5C1A24] text-[#FAF7F2] border border-[#D4AF37]/70 shadow-2xl shadow-[#07281F]/35 transition-colors duration-300 cursor-pointer"
            aria-label="Ask Our Bridal & Jewelry Stylist"
          >
            <span className="w-7 h-7 rounded-full bg-[#D4AF37] text-[#0B3B2E] flex items-center justify-center shrink-0">
              {open ? (
                <X className="w-4 h-4" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </span>
            <span className="text-xs font-semibold tracking-wide whitespace-nowrap">
              <span className="hidden sm:inline">Ask Our Bridal &amp; Jewelry Stylist</span>
              <span className="sm:hidden">AI Stylist</span>
            </span>
          </button>
        </div>
      </div>
    </>
  );
}
