"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useCart } from "@/lib/context/CartContext";
import { useEffect } from "react";

export default function CartSidebar() {
    const { items, isOpen, toggleCart, removeItem, updateQuantity, cartTotal, cartSubtotal, cartDiscount, freeItemsCount, openCheckout } = useCart();

    // Prevent body scroll when cart is open
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    const handleCheckout = () => {
        openCheckout();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={toggleCart}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                    />

                    {/* Sidebar */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "spring", damping: 30, stiffness: 300 }}
                        className="fixed top-0 right-0 bottom-0 w-full max-w-md bg-[#050816] border-l border-white/10 z-[10001] flex flex-col shadow-2xl"
                    >
                        {/* Header */}
                        <div className="flex items-center justify-between p-6 border-b border-white/10">
                            <div className="flex items-center gap-3">
                                <ShoppingBag className="w-5 h-5 text-neon-blue" />
                                <span className="text-xl font-bold text-white">Twój Koszyk</span>
                                <span className="bg-white/10 px-2 py-0.5 rounded-full text-xs font-medium text-white/60">
                                    {items.length}
                                </span>
                            </div>
                            <button
                                onClick={toggleCart}
                                className="p-2 hover:bg-white/5 rounded-full text-white/60 hover:text-white transition-colors"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Cart Items */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {items.length === 0 ? (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                                    <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center">
                                        <ShoppingBag className="w-10 h-10 text-white/20" />
                                    </div>
                                    <div>
                                        <p className="text-lg font-medium text-white">Twój koszyk jest pusty</p>
                                        <p className="text-white/40 text-sm mt-1">Dodaj coś fajnego, aby rozpocząć zakupy!</p>
                                    </div>
                                    <button
                                        onClick={toggleCart}
                                        className="mt-4 px-6 py-2 rounded-full border border-white/10 hover:bg-white/5 text-white/80 transition-colors text-sm"
                                    >
                                        Wróć do sklepu
                                    </button>
                                </div>
                            ) : (
                                items.map((item) => (
                                    <motion.div
                                        layout
                                        key={item.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, scale: 0.9 }}
                                        className="flex gap-4 p-4 rounded-2xl bg-white/5 border border-white/5"
                                    >
                                        {/* Image */}
                                        <div className="relative w-20 h-20 flex-shrink-0 bg-white/5 rounded-xl overflow-hidden">
                                            <Image
                                                src={item.image}
                                                alt={item.modelName}
                                                fill
                                                className="object-cover"
                                            />
                                        </div>

                                        {/* Details */}
                                        <div className="flex-1 flex flex-col justify-between">
                                            <div>
                                                <h4 className="font-bold text-white leading-tight">{item.modelName}</h4>
                                                <p className="text-sm text-white/50">{item.colorName}</p>
                                            </div>

                                            <div className="flex items-center justify-between mt-3">
                                                <div className="flex items-center gap-3 bg-black/40 rounded-lg p-1">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                                        className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                                                    >
                                                        <Minus className="w-3 h-3" />
                                                    </button>
                                                    <span className="text-sm font-medium text-white w-4 text-center">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                                        className="w-6 h-6 flex items-center justify-center text-white/50 hover:text-white transition-colors"
                                                    >
                                                        <Plus className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold text-neon-blue">
                                                        {(item.price * item.quantity).toFixed(2)} zł
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))
                            )}
                        </div>

                        {/* Footer */}
                        {items.length > 0 && (
                            <div className="p-6 border-t border-white/10 bg-[#050816]">
                                <div className="space-y-3 mb-6">
                                    <div className="flex justify-between text-white/60">
                                        <span>Suma częściowa</span>
                                        <span>{cartSubtotal.toFixed(2)} zł</span>
                                    </div>

                                    {/* Show promotion discount if applicable */}
                                    {cartDiscount > 0 && (
                                        <div className="flex justify-between">
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-medium">
                                                Promocja 2+1
                                                {freeItemsCount > 0 && (
                                                    <span className="text-xs ml-1">
                                                        ({freeItemsCount} {freeItemsCount === 1 ? 'gratis' : 'gratis'})
                                                    </span>
                                                )}
                                            </span>
                                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-purple-500 font-bold">
                                                -{cartDiscount.toFixed(2)} zł
                                            </span>
                                        </div>
                                    )}

                                    <div className="flex justify-between text-green-400">
                                        <span>Dostawa</span>
                                        <span className="font-medium">Za darmo</span>
                                    </div>
                                    <div className="flex justify-between text-xl font-bold text-white pt-3 border-t border-white/10">
                                        <span>Razem</span>
                                        <span>{cartTotal.toFixed(2)} zł</span>
                                    </div>
                                </div>

                                <button
                                    onClick={handleCheckout}
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg shadow-lg shadow-neon-blue/20 hover:shadow-neon-blue/40 transition-all flex items-center justify-center gap-2 group"
                                >
                                    Przejdź do płatności
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <p className="text-center text-white/30 text-xs mt-3">
                                    Bezpieczne płatności szyfrowane przez Stripe SSL
                                </p>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
}
