"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Check, Flame, Star } from "lucide-react";
import { useState, useEffect } from "react";

const TRUST_ITEMS = [
    {
        icon: Check,
        text: "Darmowa dostawa 24h",
        color: "text-white",
        iconColor: "text-neon-green"
    },
    {
        icon: Flame,
        text: "Pozostało 7 sztuk",
        color: "text-white",
        iconColor: "text-neon-orange"
    },
    {
        icon: Star,
        text: "4.9/5 (1,247 opinii)",
        color: "text-white",
        iconColor: "text-yellow-400"
    }
];

export default function TrustBar() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const CurrentIcon = TRUST_ITEMS[currentIndex].icon;

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % TRUST_ITEMS.length);
        }, 3000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="fixed top-0 left-0 right-0 z-[60] h-[44px] bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-blue/20 backdrop-blur-md border-b border-white/5 flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 bg-void/60" /> {/* Darker overlay for contrast */}

            {/* Desktop View (All visible) */}
            <div className="hidden md:flex items-center gap-8 relative z-10">
                {TRUST_ITEMS.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs font-semibold tracking-wide">
                        <item.icon className={`w-3.5 h-3.5 ${item.iconColor}`} />
                        <span className="text-white/90 text-[11px] uppercase tracking-wider text-shadow-sm">{item.text}</span>
                    </div>
                ))}
            </div>

            {/* Mobile View (Carousel) */}
            <div className="md:hidden relative z-10 w-full h-full flex items-center justify-center">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={currentIndex}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.3 }}
                        className="flex items-center gap-2"
                    >
                        <CurrentIcon className={`w-3.5 h-3.5 ${TRUST_ITEMS[currentIndex].iconColor}`} />
                        <span className="text-white/95 text-[11px] font-bold tracking-wide text-shadow-sm">
                            {TRUST_ITEMS[currentIndex].text}
                        </span>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
