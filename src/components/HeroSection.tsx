import { useRef, useState } from "react";
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, CalendarDays, Move3d, Sparkles } from "lucide-react";
import type { ShopConfig } from "../types/store";
import { LUXURY_EASE } from "./LuxuryMotion";

interface HeroSectionProps {
  shop: ShopConfig;
  onExploreCollections: () => void;
  onBookVisit: () => void;
}

export function HeroSection({
  shop,
  onExploreCollections,
  onBookVisit,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  // Subtle vertical parallax on the hero model portrait
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitParallaxY = useTransform(scrollYProgress, [0, 1], [0, 56]);
  const portraitScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.06]);

  // Smooth 3D interactive drag / touch / pointer tilt
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springConfig = { stiffness: 180, damping: 20, mass: 0.9 };
  const rotateY = useSpring(rawX, springConfig);
  const rotateX = useSpring(rawY, springConfig);
  const [isDragging, setIsDragging] = useState(false);
  const dragOrigin = useRef<{ x: number; y: number; rotX: number; rotY: number } | null>(
    null
  );
  const [imgError, setImgError] = useState(false);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      rotX: rawY.get(),
      rotY: rawX.get(),
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isDragging && dragOrigin.current) {
      const dx = e.clientX - dragOrigin.current.x;
      const dy = e.clientY - dragOrigin.current.y;
      rawX.set(Math.max(-22, Math.min(22, dragOrigin.current.rotY + dx * 0.14)));
      rawY.set(Math.max(-18, Math.min(18, dragOrigin.current.rotX - dy * 0.14)));
    } else if (frameRef.current) {
      const rect = frameRef.current.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(px * 14);
      rawY.set(-py * 12);
    }
  };

  const handlePointerUp = () => {
    setIsDragging(false);
    dragOrigin.current = null;
  };

  const handlePointerLeave = () => {
    setIsDragging(false);
    dragOrigin.current = null;
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative w-full overflow-x-clip bg-[#FAF7F2] editorial-pattern"
    >
      {/* Subtle ambient background glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full bg-[#D4AF37]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 w-[380px] h-[380px] rounded-full bg-[#0B3B2E]/6 blur-3xl"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex flex-col items-start">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.05, ease: LUXURY_EASE }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-[#D4AF37]/45 bg-[#FAF7F2]/80 text-[#5C1A24] text-[11px] uppercase tracking-[0.2em] font-semibold mb-6 shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>Flagship Atelier · {shop.area}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.16, ease: LUXURY_EASE }}
              className="font-serif text-[46px] sm:text-[62px] lg:text-[68px] xl:text-[74px] leading-[1.03] tracking-[-0.01em] text-[#0B3B2E] font-medium"
            >
              Heirlooms Forged in{" "}
              <span className="italic text-[#5C1A24] font-normal">
                Royal Gold
              </span>{" "}
              &amp; Sacred Light
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28, ease: LUXURY_EASE }}
              className="mt-6 text-[15px] sm:text-[17px] leading-[1.7] text-[#4A413C] max-w-[54ch] font-light"
            >
              Welcome to{" "}
              <strong className="font-semibold text-[#0B3B2E]">
                {shop.shopName}
              </strong>
              , {shop.area} — where hand-set Kundan Polki, temple nakshi gold, and
              GIA-certified diamonds honor generations of Indian bridal artistry.
            </motion.p>

            {/* Primary CTA Buttons with Gold Shimmer Sweep */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: LUXURY_EASE }}
              className="mt-9 flex flex-wrap items-center gap-4 w-full sm:w-auto"
            >
              <button
                onClick={onExploreCollections}
                className="gold-shimmer inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full bg-[#0B3B2E] text-[#FAF7F2] border border-[#D4AF37]/50 text-xs uppercase tracking-[0.2em] font-semibold shadow-lg shadow-[#0B3B2E]/20 hover:bg-[#07281F] transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                <span>Explore Collections</span>
                <ArrowRight className="w-4 h-4 text-[#E7CB6B]" />
              </button>

              <button
                onClick={onBookVisit}
                className="gold-shimmer inline-flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-transparent text-[#5C1A24] border border-[#5C1A24]/45 hover:border-[#D4AF37] hover:bg-[#5C1A24] hover:text-[#FAF7F2] text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 cursor-pointer w-full sm:w-auto"
              >
                <CalendarDays className="w-4 h-4" />
                <span>Book Private Store Visit</span>
              </button>
            </motion.div>

            {/* Hairline Editorial Credentials Strip */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.52, ease: LUXURY_EASE }}
              className="mt-12 pt-7 border-t border-[#D4AF37]/30 grid grid-cols-3 gap-6 w-full max-w-lg"
            >
              <div>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B3B2E] tabular-nums">
                  916
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5A514C] mt-1">
                  BIS Hallmarked
                </p>
              </div>
              <div className="border-l border-[#D4AF37]/30 pl-5">
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#5C1A24] tabular-nums">
                  32+
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5A514C] mt-1">
                  Flagship Editions
                </p>
              </div>
              <div className="border-l border-[#D4AF37]/30 pl-5">
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#0B3B2E] tabular-nums">
                  100%
                </p>
                <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] text-[#5A514C] mt-1">
                  Exchange Value
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Interactive 3D Portrait Column */}
          <div className="lg:col-span-6 xl:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: LUXURY_EASE }}
              style={{ perspective: 1300 }}
              className="relative w-full max-w-[490px] sm:max-w-[510px]"
            >
              {/* Decorative offset architectural gold frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 sm:-inset-4 rounded-t-[260px] rounded-b-[20px] border border-[#D4AF37]/45 pointer-events-none translate-x-2 translate-y-2"
              />

              {/* Interactive Drag/Tilt Frame */}
              <motion.div
                ref={frameRef}
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerLeave={handlePointerLeave}
                onPointerCancel={handlePointerUp}
                style={{
                  rotateX,
                  rotateY,
                  y: portraitParallaxY,
                  transformStyle: "preserve-3d",
                }}
                className={`relative rounded-t-[250px] rounded-b-[18px] overflow-hidden shadow-2xl shadow-[#0B3B2E]/25 border-2 border-[#D4AF37]/60 bg-gradient-to-br from-[#0B3B2E] via-[#133A2E] to-[#5C1A24] aspect-[3/4] touch-none select-none will-change-transform ${
                  isDragging ? "cursor-grabbing" : "cursor-grab"
                }`}
              >
                {!imgError ? (
                  <motion.img
                    src="/images/hero-model.jpg"
                    alt={`${shop.shopName} Bridal Kundan Polki Editorial Portrait`}
                    onError={() => setImgError(true)}
                    draggable={false}
                    style={{ scale: portraitScale }}
                    className="w-full h-full object-cover object-top transition-transform duration-300 pointer-events-none"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-[#FAF7F2]">
                    <div className="w-20 h-20 rounded-full border border-[#D4AF37] flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-[#D4AF37]" />
                    </div>
                    <p className="font-serif text-3xl text-[#E7CB6B]">
                      {shop.shopName}
                    </p>
                    <p className="text-xs uppercase tracking-[0.2em] mt-2 text-[#FAF7F2]/75">
                      Bridal Heritage Collection
                    </p>
                  </div>
                )}

                {/* Subtle luxury vignette overlay */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#07281F]/80 via-transparent to-[#0B3B2E]/15"
                />

                {/* Gold hairline interior frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 rounded-t-[238px] rounded-b-[12px] border border-[#D4AF37]/35"
                />

                {/* Floating interactive badge */}
                <div
                  style={{ transform: "translateZ(36px)" }}
                  className="absolute top-6 right-5 sm:top-8 sm:right-7 px-3 py-1.5 rounded-full bg-[#0B3B2E]/85 backdrop-blur-md border border-[#D4AF37]/50 text-[#E7CB6B] text-[10px] uppercase tracking-[0.16em] font-medium flex items-center gap-1.5 shadow-lg"
                >
                  <Move3d className="w-3.5 h-3.5" />
                  <span>{isDragging ? "Rotating" : "Drag / Tilt 3D"}</span>
                </div>

                {/* Bottom Editorial Caption inside frame */}
                <div
                  style={{ transform: "translateZ(28px)" }}
                  className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-[#FAF7F2]"
                >
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#E7CB6B] font-semibold">
                      Featured Campaign
                    </p>
                    <p className="font-serif text-xl sm:text-2xl leading-tight mt-0.5">
                      Maharani Polki Rani Haar
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="inline-block px-2.5 py-1 rounded-sm bg-[#D4AF37] text-[#0B3B2E] text-[10px] font-bold uppercase tracking-[0.12em]">
                      22K · 916
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
