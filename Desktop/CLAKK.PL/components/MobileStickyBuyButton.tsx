"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Sparkles } from "lucide-react";

export default function MobileStickyButton() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show button after scrolling 300px down
            setIsVisible(window.scrollY > 300);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="md:hidden fixed bottom-0 left-0 right-0 z-[9997] pb-safe"
                >
                    {/* Backdrop/Shadow */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none -z-10" />

                    {/* Main button container */}
                    <div className="relative px-4 pb-4 pt-2">
                        <motion.a
                            href="#product"
                            whileTap={{ scale: 0.97 }}
                            className="relative group block w-full"
                        >
                            {/* Glow effect */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose rounded-2xl blur-lg opacity-75 group-active:opacity-100 transition-opacity" />

                            {/* Button */}
                            <div className="relative w-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue rounded-xl shadow-2xl overflow-hidden">
                                {/* Shimmer effect */}
                                <motion.div
                                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                                    animate={{
                                        x: ['-200%', '200%'],
                                    }}
                                    transition={{
                                        duration: 2,
                                        repeat: Infinity,
                                        ease: "linear",
                                    }}
                                />

                                {/* Content */}
                                <div className="relative flex items-center justify-center gap-3 py-4 px-6">
                                    <motion.div
                                        animate={{ rotate: [0, -10, 10, -10, 0] }}
                                        transition={{ duration: 0.5, repeat: Infinity, repeatDelay: 3 }}
                                    >
                                        <ShoppingCart className="w-6 h-6 text-white" />
                                    </motion.div>

                                    <div className="flex flex-col items-start">
                                        <span className="text-white font-black text-lg tracking-tight">
                                            Kup teraz!
                                        </span>
                                        <div className="flex items-center gap-1.5">
                                            <Sparkles className="w-3 h-3 text-white/80" />
                                            <span className="text-white/90 text-xs font-semibold">
                                                Promocja 2+1 aktywna
                                            </span>
                                        </div>
                                    </div>

                                    {/* Arrow */}
                                    <motion.svg
                                        animate={{ x: [0, 4, 0] }}
                                        transition={{ duration: 1, repeat: Infinity }}
                                        className="w-5 h-5 text-white ml-auto"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                    </motion.svg>
                                </div>
                            </div>
                        </motion.a>

                        {/* Small text under button */}
                        <p className="text-center text-white/50 text-xs mt-2">
                            Darmowa dostawa • 30 dni zwrotu
                        </p>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
