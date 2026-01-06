"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Gift, Sparkles, Copy, Check } from "lucide-react";

export default function ExitIntentPopup() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [hasShown, setHasShown] = useState(false);
    const [copied, setCopied] = useState(false);

    const discountCode = "CLAKK10";

    useEffect(() => {
        setMounted(true);

        // Check if popup was already shown in this session
        const shown = sessionStorage.getItem('exitIntentShown');
        if (shown) {
            setHasShown(true);
            return;
        }

        // Exit intent detection
        const handleMouseLeave = (e: MouseEvent) => {
            // Only trigger if mouse leaves from top of page (going to browser UI)
            if (e.clientY <= 0 && !hasShown) {
                setIsOpen(true);
                setHasShown(true);
                sessionStorage.setItem('exitIntentShown', 'true');
            }
        };

        // Add delay before enabling exit intent (don't annoy immediate visitors)
        const timer = setTimeout(() => {
            document.addEventListener('mouseleave', handleMouseLeave);
        }, 5000); // Enable after 5 seconds

        return () => {
            clearTimeout(timer);
            document.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [hasShown]);

    const handleClose = () => {
        setIsOpen(false);
    };

    const handleCopyCode = () => {
        navigator.clipboard.writeText(discountCode);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    if (!mounted) return null;

    const popupContent = (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[10000]"
                    />

                    {/* Popup */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[10001] w-[90%] max-w-[500px]"
                    >
                        <div className="relative group">
                            {/* Main card */}
                            <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl">
                                {/* Close button */}
                                <button
                                    onClick={handleClose}
                                    className="absolute top-4 right-4 z-10 w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                >
                                    <X className="w-5 h-5 text-white/80" />
                                </button>

                                {/* Content */}
                                <div className="relative p-8 md:p-10">
                                    {/* Icon */}
                                    <motion.div
                                        animate={{
                                            rotate: [0, -10, 10, -10, 0],
                                            scale: [1, 1.1, 1]
                                        }}
                                        transition={{ duration: 0.6, delay: 0.2 }}
                                        className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/50"
                                    >
                                        <Gift className="w-10 h-10 text-white" />
                                    </motion.div>

                                    {/* Title */}
                                    <h2 className="text-2xl md:text-3xl font-black text-center text-white mb-3">
                                        Zaczekaj! 🎁
                                    </h2>
                                    <p className="text-white/70 text-center text-lg mb-2">
                                        Nie odchodź z pustymi rękami!
                                    </p>
                                    <p className="text-white text-center font-bold text-xl mb-6">
                                        Odbierz <span className="text-neon-blue">-10% RABATU</span>
                                    </p>

                                    {/* Discount code */}
                                    <div className="relative mb-6">
                                        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-rose/20 rounded-xl blur-xl" />
                                        <div className="relative bg-white/5 border-2 border-dashed border-white/30 rounded-xl p-4 flex items-center justify-between gap-3">
                                            <div className="flex items-center gap-2 flex-1">
                                                <Sparkles className="w-5 h-5 text-neon-blue flex-shrink-0" />
                                                <span className="text-white font-mono font-bold text-xl tracking-wider">
                                                    {discountCode}
                                                </span>
                                            </div>
                                            <motion.button
                                                whileTap={{ scale: 0.95 }}
                                                onClick={handleCopyCode}
                                                className="px-4 py-2 rounded-lg bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-bold flex items-center gap-2 hover:shadow-lg hover:shadow-neon-blue/30 transition-shadow"
                                            >
                                                {copied ? (
                                                    <>
                                                        <Check className="w-4 h-4" />
                                                        Skopiowano!
                                                    </>
                                                ) : (
                                                    <>
                                                        <Copy className="w-4 h-4" />
                                                        Kopiuj
                                                    </>
                                                )}
                                            </motion.button>
                                        </div>
                                    </div>

                                    {/* Instructions */}
                                    <div className="bg-white/5 rounded-xl p-4 mb-6">
                                        <p className="text-white/60 text-sm text-center leading-relaxed">
                                            Użyj kodu <span className="text-neon-blue font-bold">{discountCode}</span> przy kasie i zaoszczędź 10% na swoim zamówieniu!
                                        </p>
                                    </div>

                                    {/* CTA Buttons */}
                                    <div className="flex flex-col gap-3">
                                        <motion.a
                                            href="#pricing"
                                            onClick={handleClose}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue via-neon-purple to-neon-blue text-white font-bold text-center shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50 transition-shadow"
                                        >
                                            Odbierz rabat i kup teraz! 🚀
                                        </motion.a>
                                        <button
                                            onClick={handleClose}
                                            className="text-white/50 hover:text-white/70 text-sm transition-colors"
                                        >
                                            Nie, dziękuję
                                        </button>
                                    </div>

                                    {/* Timer / Urgency */}
                                    <div className="mt-6 flex items-center justify-center gap-2 text-white/40 text-xs">
                                        <div className="w-2 h-2 rounded-full bg-neon-rose animate-pulse" />
                                        <span>Oferta ważna tylko dziś!</span>
                                    </div>
                                </div>

                                {/* Bottom accent line */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose" />
                            </div>

                            {/* Glow effect */}
                            <div className="absolute -inset-2 bg-gradient-to-r from-neon-blue/30 via-neon-purple/30 to-neon-rose/30 rounded-3xl blur-2xl opacity-60 -z-10" />
                        </div>
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );

    return createPortal(popupContent, document.body);
}
