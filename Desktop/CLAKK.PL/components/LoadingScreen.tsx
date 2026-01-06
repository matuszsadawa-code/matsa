"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate loading process
        // In real app, you might wait for specific resources or use window.onload
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000); // 2 sekundowy loader dla efektu "premium"

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {isLoading && (
                <motion.div
                    className="fixed inset-0 z-[99999] bg-[#050816] flex flex-col items-center justify-center overflow-hidden"
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                >
                    {/* Background Effects */}
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-neon-blue/10 via-transparent to-transparent opacity-50" />

                    {/* Main Loader Content */}
                    <div className="relative flex flex-col items-center z-10">
                        {/* Logo Container with Glow */}
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ duration: 0.5 }}
                            className="relative mb-8"
                        >
                            <div className="absolute -inset-4 bg-neon-blue/20 blur-2xl rounded-full" />
                            <div className="relative w-48 h-12">
                                <Image
                                    src="/images/logo.png"
                                    alt="CLAKK Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </motion.div>

                        {/* Progress Bar */}
                        <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden relative">
                            <motion.div
                                className="absolute top-0 left-0 h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose"
                                initial={{ width: "0%" }}
                                animate={{ width: "100%" }}
                                transition={{ duration: 1.8, ease: "easeInOut" }}
                            />
                        </div>

                        {/* Loading Text */}
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="mt-4 text-white/40 text-xs font-mono tracking-widest uppercase"
                        >
                            Ładowanie doświadczenia...
                        </motion.p>
                    </div>

                    {/* Scanning Line Effect */}
                    <motion.div
                        className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-white/5 to-transparent pointer-events-none"
                        initial={{ y: "-100%" }}
                        animate={{ y: "200%" }}
                        transition={{ duration: 2, ease: "linear", repeat: Infinity }}
                    />
                </motion.div>
            )}
        </AnimatePresence>
    );
}
