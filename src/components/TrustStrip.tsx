import { Award, Gem, RefreshCw, ShieldCheck } from "lucide-react";
import { BIS_TRUST_ITEMS } from "../data/catalog";
import { EditorialReveal } from "./LuxuryMotion";

export function TrustStrip() {
  const repeatedItems = [...BIS_TRUST_ITEMS, ...BIS_TRUST_ITEMS];

  const pillars = [
    {
      icon: ShieldCheck,
      title: "BIS 916 & HUID Certified",
      desc: "Every gold creation carries an individual 6-digit laser-etched HUID traceable on the official BIS Care registry.",
    },
    {
      icon: RefreshCw,
      title: "100% Exchange Guarantee",
      desc: "Receive full prevailing gold value on zero-deduction exchange or upgrade across our bridal and everyday archives.",
    },
    {
      icon: Gem,
      title: "GIA & IGI Solitaires",
      desc: "Each natural diamond is ethically sourced, independently graded for color & clarity, and laser-inscribed for permanence.",
    },
    {
      icon: Award,
      title: "Lifetime Care & Polishing",
      desc: "Complimentary ultrasonic cleaning, prong tightness audits, and traditional kundan re-stringing at our flagship salon.",
    },
  ];

  return (
    <section id="assurance" className="w-full">
      {/* Continuous Horizontal BIS Hallmark Marquee Strip */}
      <div className="w-full bg-[#5C1A24] text-[#FAF7F2] border-y border-[#D4AF37]/45 overflow-hidden select-none marquee-container">
        <div className="animate-marquee-slow py-3.5 flex items-center gap-10 pr-10">
          {repeatedItems.map((label, idx) => (
            <div
              key={`${label}-${idx}`}
              className="flex items-center gap-3 whitespace-nowrap text-[11px] sm:text-xs uppercase tracking-[0.22em] font-semibold"
            >
              <ShieldCheck className="w-4 h-4 text-[#E7CB6B]" />
              <span>{label}</span>
              <span className="text-[#D4AF37]/50 ml-3">◆</span>
            </div>
          ))}
        </div>
      </div>

      {/* 4 Showroom Assurance Pillars */}
      <div className="w-full bg-[#F3EDE2] py-16 sm:py-20 border-b border-[#D4AF37]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <EditorialReveal
                  key={pillar.title}
                  delay={idx * 0.08}
                  className="flex flex-col items-start border-l border-[#D4AF37]/45 pl-5"
                >
                  <div className="w-11 h-11 rounded-full bg-[#0B3B2E] text-[#E7CB6B] border border-[#D4AF37]/50 flex items-center justify-center mb-4">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#0B3B2E] font-semibold leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5A514C] font-light">
                    {pillar.desc}
                  </p>
                </EditorialReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
