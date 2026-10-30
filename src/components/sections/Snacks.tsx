"use client";

import { useRef } from "react";
import { useBooking } from "@/store/booking";
import { Plus, Sparkles, Check } from "lucide-react";
import { motion, useMotionValue, useSpring, useTransform, AnimatePresence } from "framer-motion";

const SNACKS = [
  { id: "s1", name: "Truffle Popcorn", price: 12, icon: "🍿", desc: "White cheddar, gold flakes, truffle oil" },
  { id: "s2", name: "Cyber Cola", price: 6, icon: "🥤", desc: "Neon blue raspberry fuel, liquid nitrogen" },
  { id: "s3", name: "Lobster Nachos", price: 18, icon: "🧀", desc: "Spicy queso, fresh lobster, jalapeños" },
  { id: "s4", name: "Galaxy Candy", price: 5, icon: "🍬", desc: "Zero gravity sour bites, edible glitter" },
];

// 3D Tilt Card for Snacks
function SnackCard({ snack }: { snack: any }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const snacks = useBooking((s) => s.snacks) || {};
  const toggleSnack = useBooking((s) => s.toggleSnack);
  const qty = snacks[snack.id] || 0;

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], ["15deg", "-15deg"]), { stiffness: 300, damping: 30 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], ["-15deg", "15deg"]), { stiffness: 300, damping: 30 });

  const handleMouse = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const xPct = (e.clientX - rect.left) / rect.width - 0.5;
    const yPct = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={() => { x.set(0); y.set(0); }}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      className={`relative flex flex-col items-center justify-center rounded-3xl border p-8 backdrop-blur-xl transition-colors duration-300 ${qty > 0 ? 'border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_30px_rgba(212,175,55,0.15)]' : 'border-white/10 bg-white/5 hover:border-white/20'}`}
    >
      <div style={{ transform: "translateZ(40px)" }} className="flex flex-col items-center w-full">
        <span className="text-6xl mb-6 drop-shadow-[0_0_15px_rgba(255,255,255,0.3)]">{snack.icon}</span>
        <h3 className="text-white font-medium text-lg text-center">{snack.name}</h3>
        <p className="text-white/40 text-xs text-center mb-4 h-8">{snack.desc}</p>
        <p className="text-[#D4AF37] font-mono text-xl mb-6">${snack.price}</p>
        
        <button 
          onClick={() => toggleSnack(snack.id)} 
          className={`relative w-full py-3 rounded-xl font-bold text-sm overflow-hidden transition-all duration-300 flex items-center justify-center gap-2 ${qty > 0 ? 'bg-[#D4AF37] text-black' : 'bg-white/10 text-white hover:bg-white/20'}`}
        >
          <AnimatePresence mode="wait">
            {qty > 0 ? (
              <motion.span key="added" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                <Check className="h-4 w-4" /> Added ({qty})
              </motion.span>
            ) : (
              <motion.span key="add" initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -20, opacity: 0 }} className="flex items-center gap-2">
                <Plus className="h-4 w-4" /> Add to Order
              </motion.span>
            )}
          </AnimatePresence>
        </button>
      </div>
    </motion.div>
  );
}

export default function Snacks() {
  return (
    <section id="snacks" className="relative flex min-h-screen flex-col items-center justify-center bg-[#050505] py-24 px-6 overflow-hidden">
      {/* Animated Background Glow */}
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.05, 0.1, 0.05] }} 
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#D4AF37] rounded-full blur-[120px] pointer-events-none" 
      />

      <motion.div 
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
        className="relative text-center mb-16 z-10"
      >
        <h2 className="text-5xl font-light text-white mb-2 uppercase tracking-widest flex items-center justify-center gap-3">
          <Sparkles className="h-8 w-8 text-[#D4AF37] animate-pulse" /> Gourmet Menu
        </h2>
        <p className="text-white/50 font-mono text-sm tracking-widest">DELIVERED TO YOUR SEAT</p>
      </motion.div>

      <div className="relative grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl w-full z-10">
        {SNACKS.map((snack, i) => (
          <motion.div
            key={snack.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.6, type: "spring" }}
          >
            <SnackCard snack={snack} />
          </motion.div>
        ))}
      </div>

      <motion.button 
        whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
        onClick={() => document.getElementById('checkout')?.scrollIntoView({ behavior: 'smooth' })} 
        className="mt-16 relative group rounded-full bg-white px-10 py-4 text-sm font-bold text-black transition-transform z-10 overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.2)]"
      >
        <span className="relative z-10 flex items-center gap-2">Proceed to Checkout <Check className="h-4 w-4" /></span>
        <span className="absolute inset-0 bg-gradient-to-r from-[#D4AF37] to-yellow-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </motion.button>
    </section>
  );
}