"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useBooking } from "@/store/booking";
import { Plus, Minus, Sparkles, Check, Wine, Popcorn, Crown, Flame } from "lucide-react";
import { SNACKS, Snack, SnackCategory } from "@/data/snacks";

const CATEGORY_TABS: { id: "all" | SnackCategory; label: string; icon: React.ReactNode }[] = [
  { id: "all", label: "All Menu", icon: <Sparkles className="h-3.5 w-3.5" /> },
  { id: "beverages", label: "Signature Beverages", icon: <Wine className="h-3.5 w-3.5" /> },
  { id: "food", label: "Popcorn & Bites", icon: <Popcorn className="h-3.5 w-3.5" /> },
  { id: "combos", label: "Royal Combos", icon: <Crown className="h-3.5 w-3.5" /> },
];

function SnackCard({ snack }: { snack: Snack }) {
  const snacks = useBooking((s) => s.snacks);
  const toggleSnack = useBooking((s) => s.toggleSnack);
  const decrementSnack = useBooking((s) => s.decrementSnack);
  const qty = snacks[snack.id] || 0;

  return (
    <div
      className={`snack-card group relative flex flex-col justify-between overflow-hidden rounded-3xl border backdrop-blur-md transition-all duration-300 hover:-translate-y-2 ${
        qty > 0
          ? "border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_35px_rgba(212,175,55,0.25)]"
          : "border-white/10 bg-[#0b0e17]/90 hover:border-white/25 hover:shadow-[0_18px_40px_rgba(0,0,0,0.75)]"
      }`}
    >
      <div className="relative h-48 w-full overflow-hidden">
        <img
          src={snack.image}
          alt={snack.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0e17] via-[#0b0e17]/30 to-transparent" />

        {snack.badge && (
          <span className="absolute top-3 right-3 rounded-full border border-[#D4AF37]/50 bg-black/75 px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#D4AF37] backdrop-blur-sm">
            {snack.badge}
          </span>
        )}

        <span className="absolute bottom-3 left-4 rounded-full bg-black/70 border border-white/10 px-2.5 py-0.5 text-[10px] font-mono text-white/80 backdrop-blur-sm">
          {snack.serveInfo}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between p-5 pt-3">
        <div>
          <h3 className="text-white font-semibold text-base leading-snug">{snack.name}</h3>
          <p className="text-white/55 text-xs mt-1.5 mb-5 leading-relaxed line-clamp-2">
            {snack.desc}
          </p>
        </div>

        <div className="pt-3.5 border-t border-white/10 flex items-center justify-between gap-3">
          <span className="text-[#D4AF37] font-mono text-xl font-bold">${snack.price}</span>

          {qty > 0 ? (
            <div className="flex items-center gap-2 rounded-full bg-[#D4AF37] p-1 text-black shadow-[0_0_20px_rgba(212,175,55,0.4)]">
              <button
                onClick={() => decrementSnack(snack.id)}
                aria-label={`Remove one ${snack.name}`}
                className="rounded-full p-1.5 hover:bg-black/15 transition-colors"
              >
                <Minus className="h-3.5 w-3.5" />
              </button>
              <span className="min-w-[1.5rem] text-center font-mono text-xs font-bold">{qty}</span>
              <button
                onClick={() => toggleSnack(snack.id)}
                aria-label={`Add one ${snack.name}`}
                className="rounded-full p-1.5 hover:bg-black/15 transition-colors"
              >
                <Plus className="h-3.5 w-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => toggleSnack(snack.id)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white hover:border-[#D4AF37]/50 hover:bg-[#D4AF37] hover:text-black transition-all"
            >
              <Plus className="h-3.5 w-3.5" /> Add
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Snacks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState<"all" | SnackCategory>("all");
  const snacks = useBooking((s) => s.snacks);
  const toggleSnack = useBooking((s) => s.toggleSnack);

  const filteredSnacks = useMemo(
    () =>
      activeCategory === "all"
        ? SNACKS
        : SNACKS.filter((s) => s.category === activeCategory),
    [activeCategory]
  );

  const { itemCount, subtotal } = useMemo(() => {
    let count = 0;
    let total = 0;
    for (const [id, qty] of Object.entries(snacks)) {
      const item = SNACKS.find((s) => s.id === id);
      if (item && qty > 0) {
        count += qty;
        total += item.price * qty;
      }
    }
    return { itemCount: count, subtotal: total };
  }, [snacks]);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.from(".snacks-header", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".snack-card",
        { y: 28, opacity: 0, scale: 0.96 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.45,
          stagger: 0.05,
          ease: "power2.out",
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      id="snacks"
      className="relative flex min-h-screen flex-col items-center justify-center bg-[#05060a] py-28 px-6 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] bg-[#D4AF37]/10 rounded-full blur-[140px]" />

      <div className="snacks-header relative text-center mb-10 z-10 max-w-2xl">
        <p className="text-[#D4AF37] font-mono text-xs tracking-[0.35em] uppercase mb-2">
          04 Â· In-Seat Butler Service
        </p>
        <h2 className="text-4xl md:text-5xl font-light text-white mb-3 uppercase tracking-widest flex items-center justify-center gap-3">
          <Sparkles className="h-7 w-7 text-[#D4AF37]" /> Royal Lounge &amp; Beverages
        </h2>
        <p className="text-white/55 text-sm">
          Craft mocktails, barista espresso, and gourmet bites delivered directly to your Club Royal recliner cupholder.
        </p>
      </div>

      <div className="relative z-10 mb-8 w-full max-w-6xl rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-r from-[#D4AF37]/15 via-black/70 to-[#00E5FF]/10 p-4 md:px-6 flex flex-wrap items-center justify-between gap-4 backdrop-blur-md">
        <div className="flex items-center gap-3.5">
          <img
            src="https://images.unsplash.com/photo-1585647347483-22b66260dfff?auto=format&fit=crop&w=200&q=80"
            alt="Club Royal Duo Combo"
            className="h-12 w-12 rounded-xl object-cover border border-[#D4AF37]/40"
          />
          <div>
            <p className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-widest text-[#D4AF37]">
              <Flame className="h-3 w-3" /> Tonight&apos;s Lounge Pairing
            </p>
            <p className="text-sm font-medium text-white">
              Club Royal Duo Combo â€” Large Truffle Popcorn + 2 Signature Beverages ($24)
            </p>
          </div>
        </div>
        <button
          onClick={() => toggleSnack("c1")}
          className="rounded-full bg-[#D4AF37] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black hover:bg-yellow-400 transition-colors"
        >
          + Quick Add Combo
        </button>
      </div>

      <div className="relative z-10 mb-10 flex flex-wrap justify-center gap-2.5">
        {CATEGORY_TABS.map((tab) => {
          const active = activeCategory === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-mono uppercase tracking-wider transition-all ${
                active
                  ? "bg-[#D4AF37] text-black font-bold shadow-[0_0_25px_rgba(212,175,55,0.35)]"
                  : "border border-white/15 bg-white/5 text-white/70 hover:border-white/30 hover:text-white"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          );
        })}
      </div>

      <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl w-full z-10">
        {filteredSnacks.map((snack) => (
          <SnackCard key={snack.id} snack={snack} />
        ))}
      </div>

      <div className="relative z-10 mt-12 flex flex-wrap items-center justify-between gap-4 w-full max-w-3xl rounded-2xl border border-white/15 bg-black/75 px-6 py-4 backdrop-blur-md">
        <div>
          <p className="text-[11px] font-mono uppercase tracking-widest text-white/50">
            Lounge Order ({itemCount} {itemCount === 1 ? "item" : "items"})
          </p>
          <p className="font-mono text-2xl text-[#D4AF37] font-bold">${subtotal.toFixed(2)}</p>
        </div>

        <button
          onClick={() => document.getElementById("checkout")?.scrollIntoView({ behavior: "smooth" })}
          className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-sm font-bold text-black shadow-[0_0_30px_rgba(255,255,255,0.2)] transition-transform hover:scale-105"
        >
          Proceed to Checkout <Check className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
