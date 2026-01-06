"use client";

import { Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { motion } from "framer-motion";

export default function TrustBadges({ className = "" }: { className?: string }) {
    const badges = [
        {
            icon: Truck,
            title: "Darmowa dostawa",
            desc: "Dla zamówień od 100 zł",
            color: "text-blue-400"
        },
        {
            icon: RefreshCw,
            title: "30 dni na zwrot",
            desc: "Bez podania przyczyny",
            color: "text-green-400"
        },
        {
            icon: ShieldCheck,
            title: "Gwarancja jakości",
            desc: "12 miesięcy ochrony",
            color: "text-purple-400"
        }
    ];

    return (
        <div className={`grid grid-cols-1 sm:grid-cols-3 gap-4 w-full ${className}`}>
            {badges.map((badge, index) => {
                const Icon = badge.icon;
                return (
                    <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-white/10 transition-colors"
                    >
                        <div className={`p-2 rounded-lg bg-white/5 ${badge.color}`}>
                            <Icon className="w-5 h-5" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-white font-bold text-xs sm:text-sm">
                                {badge.title}
                            </span>
                            <span className="text-white/40 text-[10px] sm:text-xs">
                                {badge.desc}
                            </span>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}
