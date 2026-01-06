"use client";

import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { Sparkles } from "lucide-react";

interface ProductPreviewProps {
    imageSrc: string;
    alt: string;
    hasLED: boolean;
    colorName: string;
}

export default function ProductPreview({
    imageSrc,
    alt,
    hasLED,
    colorName
}: ProductPreviewProps) {
    const [isLoading, setIsLoading] = useState(true);

    return (
        <div className="relative w-full">
            {/* Glassmorphism container */}
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-xl p-8 sm:p-12 overflow-hidden">
                {/* Background gradient accent */}
                <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/10 via-transparent to-neon-purple/10" />

                {/* LED Badge */}
                <AnimatePresence mode="wait">
                    {hasLED && (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="absolute top-4 left-4 z-10 px-4 py-2 bg-gradient-to-r from-neon-purple to-neon-rose rounded-full flex items-center gap-2 shadow-lg"
                        >
                            <Sparkles size={16} className="text-white" />
                            <span className="text-sm font-bold text-white">LED</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Main image */}
                <div className="relative aspect-square w-full max-w-md mx-auto">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={imageSrc}
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            className="relative w-full h-full"
                        >
                            {/* Loading skeleton */}
                            {isLoading && (
                                <div className="absolute inset-0 bg-white/5 animate-pulse rounded-2xl" />
                            )}

                            <Image
                                src={imageSrc}
                                alt={alt}
                                fill
                                className="object-contain drop-shadow-2xl"
                                onLoad={() => setIsLoading(false)}
                                priority
                                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            />
                        </motion.div>
                    </AnimatePresence>

                    {/* Decorative glow effect */}
                    <motion.div
                        className="absolute inset-0 -z-10 blur-3xl opacity-30"
                        animate={{
                            scale: [1, 1.2, 1],
                            opacity: [0.2, 0.4, 0.2],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        style={{
                            background: hasLED
                                ? 'radial-gradient(circle, rgba(168,85,247,0.5) 0%, transparent 70%)'
                                : 'radial-gradient(circle, rgba(0,229,255,0.5) 0%, transparent 70%)'
                        }}
                    />
                </div>

                {/* Product info overlay */}
                <motion.div
                    key={`${hasLED}-${colorName}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="mt-6 text-center"
                >
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2">
                        CLAKK {hasLED ? 'LED' : 'Standard'}
                    </h3>
                    <p className="text-white/60">
                        {colorName}
                    </p>
                </motion.div>

                {/* Corner accents */}
                <div className="absolute top-0 left-0 w-24 h-24 border-l-2 border-t-2 border-white/10 rounded-tl-3xl" />
                <div className="absolute bottom-0 right-0 w-24 h-24 border-r-2 border-b-2 border-white/10 rounded-br-3xl" />
            </div>
        </div>
    );
}
