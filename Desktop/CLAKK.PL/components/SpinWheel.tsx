"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X, Trophy, AlertCircle, Copy, Check } from "lucide-react";
// import confetti from "canvas-confetti"; // Removed as package installation was cancelled

interface Prize {
    id: number;
    label: string;
    value: string; // Discount code
    color: string;
    textColor: string;
    probability: number;
}

const prizes: Prize[] = [
    { id: 1, label: "5% RABATU", value: "SPIN5", color: "#EC4899", textColor: "#ffffff", probability: 40 },
    { id: 2, label: "10% RABATU", value: "SPIN10", color: "#8B5CF6", textColor: "#ffffff", probability: 30 },
    { id: 3, label: "DARMOWA DOSTAWA", value: "FREESHIP", color: "#06B6D4", textColor: "#ffffff", probability: 20 },
    { id: 4, label: "Niestety :(", value: "", color: "#334155", textColor: "#94a3b8", probability: 0 }, // 0 probability normally, but handled in logic
    { id: 5, label: "15% RABATU", value: "SPIN15", color: "#F43F5E", textColor: "#ffffff", probability: 10 },
    { id: 6, label: "Niespodzianka", value: "SURPRISE", color: "#10B981", textColor: "#ffffff", probability: 0 }, // Reserved
];

export default function SpinWheel() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [isSpinning, setIsSpinning] = useState(false);
    const [hasSpun, setHasSpun] = useState(false);
    const [email, setEmail] = useState("");
    const [winResult, setWinResult] = useState<Prize | null>(null);
    const [rotation, setRotation] = useState(0);
    const [copied, setCopied] = useState(false);

    // Show popup logic
    useEffect(() => {
        setMounted(true);
        const hasSeenSpin = localStorage.getItem("clakk-spin-seen");

        // Only show if not seen before
        if (!hasSeenSpin) {
            const timer = setTimeout(() => {
                setIsOpen(true);
            }, 20000); // Show after 20 seconds (delayed as requested)
            return () => clearTimeout(timer);
        }
    }, []);

    const handleSpin = (e: React.FormEvent) => {
        e.preventDefault();
        if (!email || isSpinning) return;

        setIsSpinning(true);

        // Determine winner based on probabilities
        const random = Math.random() * 100;
        let cumulativeProbability = 0;
        let selectedPrize = prizes[0];

        for (const prize of prizes) {
            cumulativeProbability += prize.probability;
            if (random <= cumulativeProbability) {
                selectedPrize = prize;
                break;
            }
        }

        // Calculation for rotation
        const segmentAngle = 360 / prizes.length;
        const prizeIndex = prizes.findIndex(p => p.id === selectedPrize.id);

        const extraSpins = 360 * 5; // 5 full spins
        // Add randomness within the segment to not always land in center
        // const randomOffset = Math.random() * (segmentAngle - 4) + 2; 

        // Calculate target rotation to land the specific slice at the TOP marker
        const targetRotation = extraSpins + (360 - (prizeIndex * segmentAngle)) - (segmentAngle / 2);

        setRotation(targetRotation);

        setTimeout(() => {
            setIsSpinning(false);
            setHasSpun(true);
            setWinResult(selectedPrize);
            localStorage.setItem("clakk-spin-seen", "true");

            // Confetti removed
            /* confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.6 },
                zIndex: 10002
            }); */

        }, 4000); // 4 seconds spin duration
    };

    const handleClose = () => {
        setIsOpen(false);
        localStorage.setItem("clakk-spin-seen", "true"); // Don't show again if closed
    };

    const handleCopy = () => {
        if (winResult?.value) {
            navigator.clipboard.writeText(winResult.value);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    if (!mounted) return null;

    const popupContent = (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={handleClose}
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm"
                    />

                    {/* Popup Card */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="relative w-full max-w-[800px] flex flex-col md:flex-row overflow-hidden rounded-3xl bg-[#0A0E27] border border-white/20 shadow-2xl max-h-[90vh] md:max-h-none overflow-y-auto md:overflow-visible z-10"
                    >
                        {/* LEFT SIDE: THE WHEEL */}
                        <div className="w-full md:w-1/2 bg-gradient-to-br from-[#1a1f3a] to-[#0A0E27] p-8 flex items-center justify-center relative overflow-hidden min-h-[300px]">
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />

                            {/* Marker */}
                            <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 w-8 h-10">
                                <div className="w-0 h-0 border-l-[15px] border-l-transparent border-r-[15px] border-r-transparent border-t-[30px] border-t-neon-rose drop-shadow-lg" />
                            </div>

                            {/* Wheel Container */}
                            <div className="relative w-56 h-56 sm:w-64 sm:h-64">
                                <div
                                    className="w-full h-full rounded-full border-4 border-white/20 shadow-2xl overflow-hidden relative transition-transform duration-[4000ms] cubic-bezier(0.15, 0, 0.15, 1)"
                                    style={{
                                        transform: `rotate(${rotation}deg)`,
                                        background: `conic-gradient(
                                            ${prizes.map((p, i) => `${p.color} ${i * (100 / prizes.length)}% ${(i + 1) * (100 / prizes.length)}%`).join(', ')}
                                        )`
                                    }}
                                >
                                    {/* Lines dividing segments */}
                                    {prizes.map((p, i) => (
                                        <div
                                            key={p.id}
                                            className="absolute top-0 left-1/2 w-[1px] h-1/2 bg-white/20 origin-bottom"
                                            style={{ transform: `translateX(-50%) rotate(${i * (360 / prizes.length)}deg)` }}
                                        />
                                    ))}

                                    {/* Labels */}
                                    {prizes.map((p, i) => (
                                        <div
                                            key={p.id}
                                            className="absolute top-4 left-1/2 text-[9px] sm:text-[10px] font-bold text-center w-16 -ml-8"
                                            style={{
                                                transform: `rotate(${i * (360 / prizes.length) + (180 / prizes.length)}deg) translateY(10px)`,
                                                transformOrigin: '50% 110px', // Adjusted for smaller wheel
                                                color: p.textColor
                                            }}
                                        >
                                            {p.label}
                                        </div>
                                    ))}
                                </div>
                                {/* Center Cap */}
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white rounded-full shadow-lg flex items-center justify-center z-10 border-4 border-gray-200">
                                    <span className="text-lg sm:text-xl">🎰</span>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT SIDE: CONTENT form */}
                        <div className="w-full md:w-1/2 p-6 sm:p-8 md:p-10 flex flex-col justify-center relative bg-[#0A0E27]">
                            <button onClick={handleClose} className="absolute top-4 right-4 text-white/40 hover:text-white transition-colors z-20">
                                <X className="w-6 h-6" />
                            </button>

                            {!hasSpun ? (
                                <>
                                    <h2 className="text-2xl font-black text-white mb-2">
                                        Spróbuj Szczęścia! 🍀
                                    </h2>
                                    <p className="text-white/60 mb-6 text-sm sm:text-base">
                                        Zakręć kołem i wygraj gwarantowany rabat na swoje pierwsze zamówienie!
                                    </p>

                                    <form onSubmit={handleSpin} className="space-y-4">
                                        <div>
                                            <input
                                                type="email"
                                                placeholder="Twój adres email"
                                                required
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder:text-white/30 focus:outline-none focus:border-neon-blue transition-colors text-sm"
                                            />
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={isSpinning || !email}
                                            className="w-full py-3 sm:py-4 rounded-xl bg-gradient-to-r from-neon-rose to-neon-purple text-white font-bold text-base sm:text-lg shadow-lg hover:shadow-neon-purple/30 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                                        >
                                            {isSpinning ? "Kręcę..." : "ZAKRĘĆ KOŁEM! 🎲"}
                                        </button>
                                        <p className="text-center text-white/30 text-[10px] sm:text-xs">
                                            * Zapisując się, akceptujesz regulamin promocji.
                                        </p>
                                    </form>
                                </>
                            ) : (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center"
                                >
                                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                                        <Trophy className="w-8 h-8 sm:w-10 sm:h-10 text-green-400" />
                                    </div>
                                    <h2 className="text-2xl sm:text-3xl font-black text-white mb-2">
                                        GRATULACJE! 🎉
                                    </h2>
                                    <p className="text-white/80 text-base sm:text-lg mb-4 sm:mb-6">
                                        Wygrałeś: <span className="text-neon-blue font-bold">{winResult?.label}</span>
                                    </p>

                                    {/* Code Box */}
                                    <div className="bg-white/10 border-2 border-dashed border-white/30 rounded-xl p-3 sm:p-4 mb-4 sm:mb-6 flex items-center justify-between gap-3 relative overflow-hidden group">
                                        <span className="text-xl sm:text-2xl font-mono font-bold text-white tracking-widest">
                                            {winResult?.value}
                                        </span>
                                        <button
                                            onClick={handleCopy}
                                            className="px-3 py-1.5 sm:px-4 sm:py-2 bg-white/10 hover:bg-white/20 rounded-lg text-white font-medium text-xs sm:text-sm transition-colors flex items-center gap-2"
                                        >
                                            {copied ? <Check className="w-3 h-3 sm:w-4 sm:h-4" /> : <Copy className="w-3 h-3 sm:w-4 sm:h-4" />}
                                            {copied ? "Skopiowano" : "Kopiuj"}
                                        </button>
                                    </div>

                                    <button
                                        onClick={handleClose}
                                        className="w-full py-3 sm:py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-base sm:text-lg shadow-lg"
                                    >
                                        ODBIERZ NAGRODĘ I KUPUJ
                                    </button>
                                </motion.div>
                            )}
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );

    return createPortal(popupContent, document.body);
}
