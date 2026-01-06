"use client";

import { useEffect, useState, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Mail, ArrowRight, MessageCircle } from 'lucide-react';
import confetti from 'canvas-confetti';
import { useCart } from '@/lib/context/CartContext';

function SuccessContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { clearCart } = useCart();
    const [sessionId, setSessionId] = useState<string | null>(null);

    useEffect(() => {
        const trackPurchase = async (id: string) => {
            // Avoid double tracking if strict mode runs twice
            if (window.sessionStorage.getItem(`tracked_${id}`)) return;

            try {
                const { getSessionDetails } = await import('@/app/actions/orders');
                const { event } = await import('@/lib/analytics');
                const { trackServerEvent } = await import('@/app/actions/tracking');

                const session = await getSessionDetails(id);

                if (session) {
                    const eventId = crypto.randomUUID();
                    const contents = session.line_items.map((item: any) => ({
                        id: item.price?.product, // Or SKU if available
                        quantity: item.quantity,
                        item_price: item.price?.unit_amount ? item.price.unit_amount / 100 : 0
                    }));

                    // 1. Client-side
                    event('Purchase', {
                        transaction_id: id,
                        value: session.amount_total,
                        currency: session.currency,
                        content_type: 'product',
                        contents: contents,
                        event_id: eventId
                    });

                    // 2. Server-side
                    await trackServerEvent({
                        eventName: 'Purchase',
                        eventId: eventId,
                        eventUrl: window.location.href,
                        userData: {
                            email: session.customer_email || undefined
                        },
                        customData: {
                            transaction_id: id,
                            value: session.amount_total,
                            currency: session.currency,
                            content_type: 'product',
                            contents: contents,
                        }
                    });

                    window.sessionStorage.setItem(`tracked_${id}`, 'true');
                }
            } catch (err) {
                console.error('Failed to track purchase:', err);
            }
        };

        // Get session ID from URL
        const id = searchParams.get('session_id');
        if (id) {
            setSessionId(id);
            trackPurchase(id);
        }

        // Clear cart after successful payment
        clearCart();

        // Trigger confetti celebration
        const duration = 3000;
        const end = Date.now() + duration;

        const interval = setInterval(() => {
            if (Date.now() > end) {
                clearInterval(interval);
                return;
            }

            confetti({
                particleCount: 2,
                angle: 60,
                spread: 55,
                origin: { x: 0 },
                colors: ['#00e5ff', '#a855f7', '#ec4899'],
            });
            confetti({
                particleCount: 2,
                angle: 120,
                spread: 55,
                origin: { x: 1 },
                colors: ['#00e5ff', '#a855f7', '#ec4899'],
            });
        }, 50);

        return () => clearInterval(interval);
    }, [searchParams, clearCart]);

    const handleReturnToShop = () => {
        router.push('/');
    };

    const handleWhatsAppContact = () => {
        window.open('https://wa.me/48123456789?text=Cześć! Właśnie złożyłem zamówienie.', '_blank');
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#050816] via-[#0A0E27] to-[#1a1f3a] flex items-center justify-center p-4">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl w-full"
            >
                {/* Success Card */}
                <div className="bg-[#050816] rounded-2xl border border-white/10 p-8 md:p-12 text-center">
                    {/* Success Icon */}
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
                        className="inline-block mb-6"
                    >
                        <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center">
                            <CheckCircle className="w-14 h-14 text-green-400" />
                        </div>
                    </motion.div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                        Dziękujemy za zakupy! 🎉
                    </h1>

                    <p className="text-lg text-white/60 mb-8">
                        Twoje zamówienie zostało przyjęte i opłacone
                    </p>

                    {/* Session ID (if available) */}
                    {sessionId && (
                        <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/10">
                            <p className="text-sm text-white/40 mb-1">Numer zamówienia</p>
                            <p className="text-xs md:text-sm font-mono text-white/80 break-all">
                                {sessionId}
                            </p>
                        </div>
                    )}

                    {/* Info Cards */}
                    <div className="grid md:grid-cols-2 gap-4 mb-8">
                        <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-lg bg-neon-blue/20 flex items-center justify-center">
                                    <Mail className="w-5 h-5 text-neon-blue" />
                                </div>
                                <h3 className="font-semibold text-white">Email potwierdzający</h3>
                            </div>
                            <p className="text-sm text-white/60">
                                Potwierdzenie zamówienia zostało wysłane na Twój adres email
                            </p>
                        </div>

                        <div className="p-6 rounded-xl bg-white/5 border border-white/10 text-left">
                            <div className="flex items-center gap-3 mb-3">
                                <div className="w-10 h-10 rounded-lg bg-neon-purple/20 flex items-center justify-center">
                                    <Package className="w-5 h-5 text-neon-purple" />
                                </div>
                                <h3 className="font-semibold text-white">Dostawa</h3>
                            </div>
                            <p className="text-sm text-white/60">
                                Twoja paczka zostanie wysłana w ciągu 1-2 dni roboczych
                            </p>
                        </div>
                    </div>

                    {/* Estimated Delivery */}
                    <div className="mb-8 p-4 rounded-xl bg-green-500/10 border border-green-500/20">
                        <p className="text-sm text-green-400">
                            📦 Szacowany czas dostawy: 1-2 dni robocze
                        </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="space-y-3">
                        <motion.button
                            onClick={handleReturnToShop}
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold text-lg flex items-center justify-center gap-2"
                        >
                            Wróć do sklepu
                            <ArrowRight className="w-5 h-5" />
                        </motion.button>

                        <button
                            onClick={handleWhatsAppContact}
                            className="w-full px-8 py-4 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-semibold flex items-center justify-center gap-2 transition-colors"
                        >
                            <MessageCircle className="w-5 h-5" />
                            Skontaktuj się przez WhatsApp
                        </button>
                    </div>

                    {/* Support Note */}
                    <p className="mt-8 text-sm text-white/40">
                        Masz pytania? Jesteśmy do Twojej dyspozycji!
                    </p>
                </div>
            </motion.div>
        </div>
    );
}

export default function CheckoutSuccess() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-[#050816] text-white">Ładowanie...</div>}>
            <SuccessContent />
        </Suspense>
    );
}
