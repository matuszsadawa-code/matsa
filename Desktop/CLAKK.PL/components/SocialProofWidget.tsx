"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Image from "next/image";

// Mapowanie produktów na ich zdjęcia
const productImages = {
    "CLAKK LED Rainbow": "/products/CLAKK-LED/S251b21caa4c147c6bcc78f6ab4ae9ae9I.jpg_960x960q75.jpg_.png",
    "CLAKK LED Blue": "/products/CLAKK-LED/S14a9e372c65347e3908fc77f9ab1a79d1.jpg_960x960q75.jpg_.png",
    "CLAKK LED Pink": "/products/CLAKK-LED/S05d52f9e653147579ee3b130e110e8fa6.jpg_960x960q75.jpg_.png",
    "CLAKK LED Green": "/products/CLAKK-LED/S495aa80ed9c4452dbcf172798429f2e60.jpg_960x960q75.jpg_.png",
    "CLAKK Standard Black": "/products/CLAKK-NO LED/S2d4d5d00e6ea4dacbe56fb2caa062f03N.jpg_960x960q75.jpg_.png"
};

// Realistyczne dane polskie
const purchaseData = {
    femaleNames: [
        "Ania", "Kasia", "Magda", "Ola", "Zosia", "Ewa", "Marta", "Karolina",
        "Natalia", "Wiktoria", "Julia", "Dominika", "Paulina", "Agnieszka"
    ],
    maleNames: [
        "Michał", "Paweł", "Jakub", "Kamil", "Mateusz", "Adam", "Piotr", "Tomasz"
    ],
    cities: [
        "Warszawy", "Krakowa", "Wrocławia", "Poznania", "Gdańska", "Łodzi",
        "Katowic", "Szczecina", "Bydgoszczy", "Lublina", "Białegostoku",
        "Rzeszowa", "Torunia", "Gdyni", "Olsztyna", "Częstochowy", "Kielc",
        "Radomia", "Zabrze", "Gliwic", "Sopotu"
    ],
    products: [
        "CLAKK LED Rainbow",
        "CLAKK LED Blue",
        "CLAKK Standard Black",
        "CLAKK LED Pink",
        "CLAKK LED Green"
    ],
    timeAgo: [
        "2 minuty temu",
        "5 minut temu",
        "11 minut temu",
        "23 minuty temu",
        "36 minut temu",
        "1 godzinę temu"
    ]
};

function getRandomItem<T>(array: T[]): T {
    return array[Math.floor(Math.random() * array.length)];
}

interface RecentPurchase {
    id: string;
    name: string;
    gender: 'male' | 'female';
    city: string;
    product: string;
    timeAgo: string;
    image: string;
}

function generatePurchase(): RecentPurchase {
    const product = getRandomItem(purchaseData.products);
    // Losowanie płci (50/50)
    const gender: 'male' | 'female' = Math.random() > 0.5 ? 'male' : 'female';
    // Wybór imienia w zależności od płci
    const name = gender === 'female'
        ? getRandomItem(purchaseData.femaleNames)
        : getRandomItem(purchaseData.maleNames);

    return {
        id: Math.random().toString(36).substring(7),
        name: name,
        gender: gender,
        city: getRandomItem(purchaseData.cities),
        product: product,
        timeAgo: getRandomItem(purchaseData.timeAgo),
        image: productImages[product as keyof typeof productImages]
    };
}

export default function SocialProofWidget() {
    const [currentPurchase, setCurrentPurchase] = useState<RecentPurchase | null>(null);
    const [isVisible, setIsVisible] = useState(false);
    const [isDismissed, setIsDismissed] = useState(false);
    const [mounted, setMounted] = useState(false);

    // Ensure component is mounted (for SSR safety)
    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        // Nie pokazuj widgetu jeśli użytkownik go zamknął
        if (isDismissed) return;

        // First appearance - random delay 12-18s (slower start as requested)
        const initialDelay = Math.random() * 6000 + 12000;

        const showNotification = () => {
            setCurrentPurchase(generatePurchase());
            setIsVisible(true);

            // Hide after 6 seconds
            setTimeout(() => {
                setIsVisible(false);
            }, 6000);
        };

        // Initial timeout
        const initialTimeout = setTimeout(showNotification, initialDelay);

        // Repeat every 40-50 seconds (less frequent as requested)
        const interval = setInterval(() => {
            if (!isDismissed) {
                showNotification();
            }
        }, Math.random() * 10000 + 40000);

        return () => {
            clearTimeout(initialTimeout);
            clearInterval(interval);
        };
    }, [isDismissed]);

    const handleDismiss = () => {
        setIsVisible(false);
        setIsDismissed(true);
    };

    // Don't render on server or if not mounted
    if (!mounted) return null;

    const widgetContent = (
        <AnimatePresence>
            {isVisible && currentPurchase && (
                <motion.div
                    key={currentPurchase.id}
                    initial={{ opacity: 0, y: 50, x: -20 }}
                    animate={{ opacity: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, y: 20, x: -20 }}
                    transition={{ type: "spring", damping: 20, stiffness: 300 }}
                    className="fixed max-md:top-[140px] max-md:left-4 md:bottom-6 md:left-6 z-[9999] max-w-[calc(100vw-32px)]"
                >
                    <div className="relative group">
                        {/* Main Card */}
                        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl">
                            {/* Glow effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/10 to-transparent opacity-50" />

                            {/* Content */}
                            <div className="relative p-4 flex items-start gap-3">
                                {/* Product Image */}
                                <div className="flex-shrink-0 w-16 h-16 rounded-xl overflow-hidden bg-white/5 border border-white/10 shadow-lg">
                                    <Image
                                        src={currentPurchase.image}
                                        alt={currentPurchase.product}
                                        width={64}
                                        height={64}
                                        className="w-full h-full object-cover"
                                    />
                                </div>

                                {/* Text */}
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-start justify-between gap-2">
                                        <div className="flex-1">
                                            <p className="text-white font-bold text-sm leading-tight">
                                                {currentPurchase.name} z {currentPurchase.city}
                                            </p>
                                            <p className="text-white/60 text-xs mt-0.5">
                                                właśnie {currentPurchase.gender === 'female' ? 'zakupiła' : 'zakupił'}
                                            </p>
                                        </div>

                                        {/* Close button */}
                                        <button
                                            onClick={handleDismiss}
                                            className="flex-shrink-0 w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                        >
                                            <X className="w-3.5 h-3.5 text-white/60" />
                                        </button>
                                    </div>

                                    <p className="text-neon-blue font-semibold text-sm mt-1.5">
                                        {currentPurchase.product}
                                    </p>

                                    <p className="text-white/40 text-xs mt-1.5 flex items-center gap-1">
                                        <span className="inline-block w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                                        {currentPurchase.timeAgo}
                                    </p>
                                </div>
                            </div>

                            {/* Bottom accent line */}
                            <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose" />
                        </div>

                        {/* Glow behind card */}
                        <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue/30 via-neon-purple/30 to-neon-rose/30 rounded-2xl blur-xl opacity-60 -z-10" />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );

    // Use portal to render directly in body (bypasses body transform issue)
    return createPortal(widgetContent, document.body);
}
