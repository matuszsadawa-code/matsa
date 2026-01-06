"use client";

import { motion } from "framer-motion";
import { Zap, Package } from "lucide-react";

interface ModelSelectorProps {
    hasLED: boolean;
    onSelect: (hasLED: boolean) => void;
    priceNoLED: number;
    priceLED: number;
    currency: string;
}

export default function ModelSelector({
    hasLED,
    onSelect,
    priceNoLED,
    priceLED,
    currency
}: ModelSelectorProps) {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white/90">
                Wybierz Wariant
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* NO LED Option */}
                <motion.button
                    onClick={() => onSelect(false)}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${!hasLED
                            ? 'border-neon-blue bg-neon-blue/10 shadow-[0_0_30px_rgba(0,229,255,0.3)]'
                            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                        }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {/* Icon */}
                    <div className={`mb-4 flex justify-center ${!hasLED ? 'text-neon-blue' : 'text-white/60'
                        }`}>
                        <Package size={40} strokeWidth={1.5} />
                    </div>

                    {/* Title */}
                    <h4 className={`text-lg font-bold mb-2 ${!hasLED ? 'text-white' : 'text-white/80'
                        }`}>
                        CLAKK Standard
                    </h4>

                    {/* Price */}
                    <div className={`text-3xl font-bold mb-2 ${!hasLED ? 'text-neon-blue' : 'text-white/70'
                        }`}>
                        {priceNoLED} {currency}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/60">
                        Klasyczny brelok antystresowy bez podświetlenia
                    </p>

                    {/* Selected Indicator */}
                    {!hasLED && (
                        <motion.div
                            className="absolute -top-2 -right-2 w-6 h-6 bg-neon-blue rounded-full flex items-center justify-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                            <svg className="w-4 h-4 text-slate-900" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </motion.div>
                    )}
                </motion.button>

                {/* LED Option */}
                <motion.button
                    onClick={() => onSelect(true)}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${hasLED
                            ? 'border-neon-purple bg-neon-purple/10 shadow-[0_0_30px_rgba(168,85,247,0.3)]'
                            : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/10'
                        }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                >
                    {/* Icon with glow */}
                    <div className={`mb-4 flex justify-center ${hasLED ? 'text-neon-purple' : 'text-white/60'
                        }`}>
                        <Zap size={40} strokeWidth={1.5} fill={hasLED ? "currentColor" : "none"} />
                    </div>

                    {/* Title */}
                    <h4 className={`text-lg font-bold mb-2 ${hasLED ? 'text-white' : 'text-white/80'
                        }`}>
                        CLAKK LED
                    </h4>

                    {/* Price */}
                    <div className={`text-3xl font-bold mb-2 ${hasLED ? 'text-neon-purple' : 'text-white/70'
                        }`}>
                        {priceLED} {currency}
                    </div>

                    {/* Description */}
                    <p className="text-sm text-white/60">
                        Premium wersja z kolorowym podświetleniem LED
                    </p>

                    {/* Badge */}
                    {hasLED && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-gradient-to-r from-neon-purple to-neon-rose rounded-full text-xs font-bold whitespace-nowrap">
                            REKOMENDOWANE
                        </div>
                    )}

                    {/* Selected Indicator */}
                    {hasLED && (
                        <motion.div
                            className="absolute -top-2 -right-2 w-6 h-6 bg-neon-purple rounded-full flex items-center justify-center"
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                        >
                            <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                            </svg>
                        </motion.div>
                    )}
                </motion.button>
            </div>
        </div>
    );
}
