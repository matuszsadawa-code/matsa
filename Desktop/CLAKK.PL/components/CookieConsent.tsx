"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Cookie, X } from "lucide-react";

export default function CookieConsent() {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const consent = localStorage.getItem("cookie-consent");
        if (!consent) {
            // Show after a short delay
            const timer = setTimeout(() => setIsVisible(true), 1500);
            return () => clearTimeout(timer);
        }
    }, []);

    const handleAccept = () => {
        localStorage.setItem("cookie-consent", "accepted");
        setIsVisible(false);
    };

    const handleDecline = () => {
        localStorage.setItem("cookie-consent", "declined");
        setIsVisible(false);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    initial={{ y: 100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 100, opacity: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="fixed bottom-0 left-0 right-0 z-[10000] p-4 flex justify-center pointer-events-none"
                >
                    <div className="bg-[#0A0E27]/95 backdrop-blur-xl border border-white/10 p-4 sm:p-5 rounded-2xl shadow-2xl max-w-4xl w-full pointer-events-auto flex flex-col sm:flex-row items-center gap-4 sm:gap-6 relative overflow-hidden">

                        {/* Gradient Glow */}
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose" />

                        {/* Icon */}
                        <div className="p-3 bg-white/5 rounded-xl hidden sm:block">
                            <Cookie className="w-6 h-6 text-neon-blue" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center sm:text-left">
                            <h3 className="text-white font-bold text-sm mb-1">Dbamy o Twoją prywatność 🍪</h3>
                            <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                                Używamy plików cookies, aby zapewnić Ci najlepsze doświadczenia na naszej stronie, analizować ruch i personalizować treści.
                            </p>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                            <button
                                onClick={handleDecline}
                                className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl border border-white/10 text-white/70 text-sm font-medium hover:bg-white/5 transition-colors"
                            >
                                Odmów
                            </button>
                            <button
                                onClick={handleAccept}
                                className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-bold shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40 transition-shadow"
                            >
                                Akceptuję
                            </button>
                        </div>

                        {/* Close X */}
                        <button
                            onClick={() => setIsVisible(false)}
                            className="absolute top-2 right-2 p-1 text-white/20 hover:text-white/60 transition-colors sm:hidden"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
