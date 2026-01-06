"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { productConfig } from "@/data/productData";
import TrustBadges from "../TrustBadges";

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

    const handlePurchase = async () => {
        setIsLoading(true);

        // Get the correct link based on selection
        const link = hasLED
            ? productConfig.paymentLinks?.LED
            : productConfig.paymentLinks?.noLED;

        if (link) {
            // Visualize loading for a brief moment for better UX
            await new Promise(resolve => setTimeout(resolve, 800));
            // Redirect to Stripe
            // We can append the selected color as a UTM param or similar if the link supports it
            // e.g. ?client_reference_id=color_id
            window.location.href = `${link}?prefilled_email=&locale=pl`;
        } else {
            console.error("No payment link configured");
            setIsLoading(false);
            alert("Konfiguracja płatności jest w trakcie aktualizacji. Spróbuj ponownie później.");
        }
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

            {/* Express Checkout - One-Tap Buy */}
            <div className="space-y-3">
                <div className="flex items-center gap-3 opacity-60">
                    <div className="h-px flex-1 bg-white/20" />
                    <span className="text-xs uppercase tracking-wider text-white">Lub szybka płatność</span>
                    <div className="h-px flex-1 bg-white/20" />
                </div>

                <div className="grid grid-cols-2 gap-3">
                    {/* Apple Pay */}
                    <button
                        onClick={handlePurchase}
                        disabled={isLoading}
                        className="h-12 bg-black border border-white/20 rounded-xl flex items-center justify-center hover:bg-black/80 hover:border-white/40 transition-all group disabled:opacity-50"
                    >
                        <svg className="h-6 w-auto text-white fill-current" viewBox="0 0 38 12" xmlns="http://www.w3.org/2000/svg">
                            <path d="M5.6 5.85c.1-1.35.9-2.3 2.1-2.9-1.05-1.5-2.7-1.55-3.25-1.6C2.95 1.3 1.55 2.15.8 2.15c-.75 0-1.9-.8-3.15-.75C-4 1.55-5.5 2.55-6.3 3.9c-1.65 2.85-.45 7.05 1.15 9.35.8 1.15 1.7 2.45 2.95 2.4 1.25-.05 1.7-.8 3.2-.8s1.95.8 3.3.75c1.35-.05 2.15-1.3 2.95-2.5.95-1.3 1.35-2.55 1.35-2.6-.05-.05-2.55-.95-2.55-3.8zM2.85 1.3c.7-.85 1.15-2.05 1-3.25-1 .05-2.2.65-2.9 1.5-.65.75-1.2 1.95-1.05 3.2 1.15.1 2.3-.65 2.95-1.45z" fill="white" transform="translate(6.5, 0)" />
                            <foreignObject width="100%" height="100%">
                                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'white', fontWeight: 'bold', fontSize: '18px', fontFamily: '-apple-system, sans-serif' }}>
                                    <span className="ml-1 tracking-tight">Pay</span>
                                </div>
                            </foreignObject>
                        </svg>
                        <span className="ml-1.5 font-bold text-white text-lg tracking-tight font-sans">Pay</span>
                    </button>

                    {/* Google Pay */}
                    <button
                        onClick={handlePurchase}
                        disabled={isLoading}
                        className="h-12 bg-white border border-gray-200 rounded-xl flex items-center justify-center hover:bg-gray-50 transition-all disabled:opacity-50"
                    >
                        <div className="flex items-center gap-1.5">
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
                            </svg>
                            <span className="font-bold text-gray-600 text-lg tracking-tight font-sans">Pay</span>
                        </div>
                    </button>
                </div>
            </div>

            {/* Trust badges - New Component */}
            <TrustBadges className="mt-4" />
        </div>
    );
}
