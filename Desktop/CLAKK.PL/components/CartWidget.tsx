"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/lib/context/CartContext";

export default function CartWidget() {
    const { toggleCart, cartCount } = useCart();

    // Don't show if cart is empty
    if (cartCount === 0) return null;

    return (
        <motion.button
            onClick={toggleCart}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed max-md:top-[140px] max-md:right-4 max-md:bottom-auto md:bottom-6 md:right-6 z-[9996] group"
            aria-label="Otwórz koszyk"
        >
            {/* Pulsing effect */}
            <span className="absolute inset-0 rounded-full bg-cyan-500 opacity-20 animate-ping duration-[2s]" />

            <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(6,182,212,0.4)] hover:shadow-[0_6px_25px_rgba(6,182,212,0.6)] transition-shadow duration-300">
                <ShoppingCart className="w-7 h-7 text-white" strokeWidth={2.5} />

                {/* Cart Count Badge */}
                {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 flex h-6 w-6">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-pink-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-6 w-6 bg-gradient-to-br from-pink-500 to-rose-600 items-center justify-center text-xs text-white font-bold shadow-lg">
                            {cartCount > 9 ? '9+' : cartCount}
                        </span>
                    </span>
                )}
            </div>

            {/* Tooltip */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                <p className="text-gray-800 text-sm font-bold">
                    Koszyk ({cartCount} {cartCount === 1 ? 'przedmiot' : 'przedmioty'})
                </p>
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-white" />
            </div>
        </motion.button>
    );
}
