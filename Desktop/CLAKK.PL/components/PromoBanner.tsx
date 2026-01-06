"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import { Sparkles, Gift } from "lucide-react";

export default function PromoBanner() {
    const [timeLeft, setTimeLeft] = useState({
        hours: 0,
        minutes: 0,
        seconds: 0
    });

    useEffect(() => {
        // Set end time - 24 hours from now (or specific date)
        const getEndTime = () => {
            const saved = localStorage.getItem('promoEndTime');
            if (saved) {
                return parseInt(saved);
            }
            // Set to end of day (midnight)
            const end = new Date();
            end.setHours(23, 59, 59, 999);
            const endTime = end.getTime();
            localStorage.setItem('promoEndTime', endTime.toString());
            return endTime;
        };

        const endTime = getEndTime();

        const updateTimer = () => {
            const now = new Date().getTime();
            const distance = endTime - now;

            if (distance < 0) {
                // Reset for next day
                localStorage.removeItem('promoEndTime');
                const newEnd = new Date();
                newEnd.setHours(23, 59, 59, 999);
                localStorage.setItem('promoEndTime', newEnd.getTime().toString());
                return;
            }

            setTimeLeft({
                hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
                minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
                seconds: Math.floor((distance % (1000 * 60)) / 1000)
            });
        };

        updateTimer();
        const interval = setInterval(updateTimer, 1000);

        return () => clearInterval(interval);
    }, []);

    const formatTime = (num: number) => String(num).padStart(2, '0');

    return (
        <div className="fixed top-0 left-0 right-0 z-[9998] bg-gradient-to-r from-neon-rose via-neon-purple to-neon-blue">
            <div className="relative overflow-hidden">
                {/* Animated shimmer effect */}
                <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{
                        x: ['-200%', '200%'],
                    }}
                    transition={{
                        duration: 3,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                />

                {/* Content */}
                <div className="relative container mx-auto px-4">
                    <div className="flex items-center justify-center gap-2 sm:gap-3 py-2.5 flex-wrap">
                        {/* Left Icon */}
                        <motion.div
                            animate={{ rotate: [0, 10, -10, 0] }}
                            transition={{ duration: 2, repeat: Infinity }}
                            className="hidden sm:block"
                        >
                            <Sparkles className="w-4 h-4 text-white" />
                        </motion.div>

                        {/* Text */}
                        <div className="flex items-center gap-2 text-white flex-wrap justify-center">
                            <Gift className="w-4 h-4 flex-shrink-0" />
                            <p className="text-xs sm:text-sm font-bold tracking-wide">
                                <span className="hidden sm:inline">🎉 PROMOCJA 2+1 • </span>
                                Kup 2, <span className="underline decoration-wavy decoration-white/60">3. za 0 ZŁ</span>
                            </p>
                        </div>

                        {/* Countdown Timer */}
                        <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                            <span className="text-white/90 text-xs font-medium hidden sm:inline">Kończy się za:</span>
                            <div className="flex items-center gap-1">
                                <TimeBlock value={timeLeft.hours} label="g" />
                                <span className="text-white font-bold text-xs">:</span>
                                <TimeBlock value={timeLeft.minutes} label="m" />
                                <span className="text-white font-bold text-xs">:</span>
                                <TimeBlock value={timeLeft.seconds} label="s" />
                            </div>
                        </div>

                        {/* Right Icon */}
                        <motion.div
                            animate={{ rotate: [0, -10, 10, 0] }}
                            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
                            className="hidden sm:block"
                        >
                            <Sparkles className="w-4 h-4 text-white" />
                        </motion.div>
                    </div>
                </div>

                {/* Bottom gradient line */}
                <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            </div>
        </div>
    );
}

function TimeBlock({ value, label }: { value: number; label: string }) {
    return (
        <div className="flex flex-col items-center">
            <motion.span
                key={value}
                initial={{ y: -10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-white font-bold text-sm sm:text-base tabular-nums min-w-[20px] text-center"
            >
                {String(value).padStart(2, '0')}
            </motion.span>
        </div>
    );
}
