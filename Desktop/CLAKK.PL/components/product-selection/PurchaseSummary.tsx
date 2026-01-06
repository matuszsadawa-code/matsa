"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { productConfig } from "@/data/productData";
import TrustBadges from "../TrustBadges";
import { useCart } from "@/lib/context/CartContext";

interface PurchaseSummaryProps {
    modelName: string;
    colorName: string;
    price: number;
    currency: string;
    hasLED: boolean;
}

export default function PurchaseSummary({
    modelName,
    colorName,
    price,
    currency,
    hasLED
}: PurchaseSummaryProps) {
    const [isLoading, setIsLoading] = useState(false);
    const { addItem } = useCart();

    const handlePurchase = async () => {
        setIsLoading(true);

        // Find the image URL for the selected item
        const selectedColor = productConfig.colors.find(c => c.name === colorName);
        const image = hasLED ? selectedColor?.imageLED : selectedColor?.imageNoLED;

        addItem({
            modelName,
            colorName,
            price,
            hasLED,
            image: image || "",
        });

        setIsLoading(false);
    };

    return (
        <div className="space-y-6">
            {/* Configuration summary */}
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <h3 className="text-sm font-semibold text-white/60 mb-3">
                    Twoja Konfiguracja
                </h3>

                <div className="space-y-2">
                    <div className="flex justify-between items-center">
                        <span className="text-white/80">Model:</span>
                        <span className="font-semibold text-white">{modelName}</span>
                    </div>

                    <div className="flex justify-between items-center">
                        <span className="text-white/80">Kolor:</span>
                        <span className="font-semibold text-white">{colorName}</span>
                    </div>

                    <div className="h-px bg-white/10 my-3" />

                    {/* Price */}
                    <div className="flex justify-between items-center">
                        <span className="text-lg text-white/80">Cena:</span>
                        <motion.span
                            key={price}
                            initial={{ scale: 1.2, color: hasLED ? '#a855f7' : '#00e5ff' }}
                            animate={{ scale: 1, color: '#ffffff' }}
                            className="text-3xl font-bold text-white"
                        >
                            {price} {currency}
                        </motion.span>
                    </div>
                </div>
            </div>

            {/* CTA Button */}
            <motion.button
                onClick={handlePurchase}
                disabled={isLoading}
                className="relative w-full group overflow-hidden rounded-2xl shadow-lg shadow-neon-blue/20 disabled:opacity-70 disabled:cursor-wait"
                whileHover={{ scale: isLoading ? 1 : 1.02 }}
                whileTap={{ scale: isLoading ? 1 : 0.98 }}
            >
                {/* Animated gradient background */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose"
                    animate={{
                        backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    style={{
                        backgroundSize: '200% 100%'
                    }}
                />

                {/* Pulsing glow effect */}
                <motion.div
                    className="absolute inset-0 bg-white/20"
                    animate={{
                        opacity: [0, 0.3, 0],
                        scale: [1, 1.05, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />

                {/* Button content */}
                <div className="relative px-8 py-5 flex items-center justify-center gap-3">
                    {isLoading ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                        <ShoppingCart size={24} className="text-white" />
                    )}
                    <span className="text-lg font-bold text-white">
                        {isLoading ? "Przetwarzanie..." : "Kup Teraz"}
                    </span>
                </div>

                {/* Hover shine effect */}
                {!isLoading && (
                    <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"
                    />
                )}
            </motion.button>

            {/* Trust badges - New Component */}
            <TrustBadges className="mt-4" />
        </div>
    );
}
