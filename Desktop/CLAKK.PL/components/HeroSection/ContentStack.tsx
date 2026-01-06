"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Palette, Zap, Target, Star, ShieldCheck, Truck, Sparkles } from "lucide-react";
import CTASection from "./CTASection";

export default function ContentStack() {
    return (
        <div className="flex flex-col items-center lg:items-start text-center lg:text-left pt-2 lg:pt-6 max-w-xl mx-auto lg:mx-0">
            {/* Header Sequence */}
            <div className="mb-2 lg:mb-4">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 backdrop-blur-sm mb-2 shadow-[0_0_20px_rgba(0,229,255,0.3)]"
                >
                    <Sparkles className="w-3.5 h-3.5 text-neon-blue" />
                    <span className="text-[11px] uppercase tracking-[2px] text-white font-bold">
                        Nowość 2026
                    </span>
                </motion.div>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.5 }}
                    className="text-4xl md:text-7xl font-[800] tracking-tighter text-white mb-0 leading-[0.9]"
                >
                    Brelok CLAKK
                </motion.h1>
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4, duration: 0.5 }}
                    className="text-3xl md:text-6xl font-black text-gradient-animated leading-tight pb-1 drop-shadow-[0_0_20px_rgba(6,182,212,0.3)]"
                >
                    ANTYSTRES & FOCUS
                </motion.h2>
            </div>

            {/* One-Liner */}
            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="text-sm md:text-xl text-slate-300 font-medium leading-relaxed mb-4 lg:mb-6 max-w-sm md:max-w-md"
            >
                Twój gadżet na stres i koncentrację.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="w-full overflow-x-auto pb-2 mb-4 lg:mb-6 no-scrollbar flex justify-center lg:justify-start"
            >
                <div className="flex items-center gap-3">
                    {[
                        { icon: Truck, text: "Dostawa InPost" },
                        { icon: Zap, text: "Płatność Blik" },
                        { icon: ShieldCheck, text: "14 dni na zwrot" },
                    ].map((feature, i) => (
                        <div key={i} className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                            <feature.icon className="w-3.5 h-3.5 text-neon-blue" />
                            <span className="text-xs font-medium text-white/90 whitespace-nowrap">{feature.text}</span>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* Social Proof Compact - Desktop only */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="hidden lg:flex items-center gap-3 mb-2"
            >
                <div className="flex -space-x-3">
                    {[
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100&auto=format&fit=crop"
                    ].map((img, i) => (
                        <div key={i} className="relative w-9 h-9 rounded-full border-2 border-[#050816] bg-slate-800 flex items-center justify-center overflow-hidden z-[10]">
                            <Image
                                src={img}
                                alt={`Customer ${i + 1}`}
                                width={36}
                                height={36}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>
                <div className="flex flex-col items-start translate-x-1">
                    <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <span className="text-[11px] md:text-xs text-slate-400 font-medium tracking-tight">
                        Zaufało nam <span className="text-white font-bold">3,000+ osób</span>
                    </span>
                </div>
            </motion.div>

            {/* CTA Section - Desktop only */}
            <div className="hidden lg:block">
                <CTASection />
            </div>
        </div>
    );
}
