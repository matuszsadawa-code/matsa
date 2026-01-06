"use client";

import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { XCircle, ArrowLeft, ShoppingCart, MessageCircle } from 'lucide-react';

export default function CheckoutCancel() {
    const router = useRouter();

    const handleReturnToCart = () => {
        router.push('/#product');
        // Small delay to ensure page loads, then open cart
        setTimeout(() => {
            // Trigger cart open event if needed
            window.dispatchEvent(new CustomEvent('openCart'));
        }, 100);
    };

    const handleReturnToShop = () => {
        router.push('/');
    };

    const handleWhatsAppContact = () => {
        window.open('https://wa.me/48123456789?text=Cześć! Potrzebuję pomocy z zamówieniem.', '_blank');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#050816] via-[#0A0E27] to-[#1a1f3a] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl w-full"
            >
                {/* Cancel Card */}
                <div className="bg-[#050816] rounded-2xl border border-white/10 p-8 md:p-12 text-center">
                    {/* Cancel Icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="inline-block mb-6"
                    >
                        <div className="w-24 h-24 rounded-full bg-orange-500/20 flex items-center justify-center">
                            <XCircle className="w-14 h-14 text-orange-400" />
                        </div>
                    </motion.div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Płatność anulowana
                    </h1>

                    <p className="text-lg text-white/60 mb-8">
                        Nie przejmuj się! Twoje produkty nadal czekają w koszyku
                    </p>

                    {/* Info */}
                    <div className="mb-8 p-6 rounded-xl bg-white/5 border border-white/10 text-left">
                        <h3 className="font-semibold text-white mb-3">Co się stało?</h3>
                        <ul className="space-y-2 text-sm text-white/60">
                            <li className="flex items-start gap-2">
                                <span className="text-orange-400 mt-1">•</span>
                                <span>Proces płatności został przerwany</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-orange-400 mt-1">•</span>
                                <span>Twoje produkty są bezpiecznie zapisane w koszyku</span>
                            </li>
                            <li className="flex items-start gap-2">
                                <span className="text-orange-400 mt-1">•</span>
                                <span>Możesz kontynuować zakupy w dowolnym momencie</span>
                            </li>
                        </ul>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <motion.button
                            onClick={handleReturnToCart}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg flex items-center justify-center gap-2"
                        >
                            <ShoppingCart className="w-5 h-5" />
                            Wróć do koszyka
                        </motion.button>

                        <button
                            onClick={handleReturnToShop}
                            className="w-full px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                            Kontynuuj zakupy
                        </button>

                        <button
                            onClick={handleWhatsAppContact}
                            className="w-full px-8 py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white/80 font-medium flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Potrzebujesz pomocy? Napisz do nas
                        </button>
                    </div>

                    {/* Support Note */}
                    <p className="mt-8 text-sm text-white/40">
                        W razie pytań lub problemów, jesteśmy tutaj, aby pomóc!
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
