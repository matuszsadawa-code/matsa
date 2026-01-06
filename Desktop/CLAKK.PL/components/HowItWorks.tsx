"use client";

import { motion } from "framer-motion";
import { Package, MousePointerClick, Sparkles, ArrowRight, Info } from "lucide-react";
import Section from "./ui/Section";
import { cn } from "@/lib/utils";

const steps = [
    {
        number: "01",
        icon: Package,
        title: "Rozpakuj",
        description: "Otwórz eleganckie opakowanie i poczuj jakość premium w dłoni",
        gradient: "from-cyan-400 via-cyan-500 to-blue-600",
        bgGlow: "bg-cyan-500/20",
        delay: 0.1,
    },
    {
        number: "02",
        icon: MousePointerClick,
        title: "Kliknij",
        description: "Mechanizm Blue Switch zapewnia satysfakcjonujący, uzależniający dźwięk",
        gradient: "from-fuchsia-400 via-purple-500 to-purple-600",
        bgGlow: "bg-purple-500/20",
        delay: 0.2,
    },
    {
        number: "03",
        icon: Sparkles,
        title: "Relaksuj",
        description: "Poczuj natychmiastowe rozładowanie stresu i wyciszenie umysłu",
        gradient: "from-emerald-400 via-green-500 to-teal-500",
        bgGlow: "bg-emerald-500/20",
        delay: 0.3,
    },
];

export default function HowItWorks() {
    return (
        <Section id="how-it-works" className="min-h-screen py-16 md:py-24 relative overflow-hidden flex items-center">
            <div className="relative z-10 container mx-auto px-4 w-full">
                {/* Header */}
                <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 backdrop-blur-sm mb-6 shadow-[0_0_30px_rgba(0,229,255,0.2)]"
                    >
                        <Info className="w-4 h-4 text-neon-blue" />
                        <span className="text-sm font-bold uppercase tracking-widest text-white">How It Works</span>
                    </motion.div>

                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight"
                    >
                        <span className="text-white">Proste jak </span>
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-purple-500 to-neon-pink animate-gradient-x">
                            1-2-3
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 text-lg md:text-xl max-w-xl mx-auto"
                    >
                        Od rozpakowania do pełnego relaksu w kilka sekund
                    </motion.p>
                </div>

                {/* 3-Step Process */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
                    {steps.map((step, index) => (
                        <motion.div
                            key={step.number}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: step.delay }}
                            className="relative group"
                        >
                            {/* Connecting Arrow (desktop only) */}
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-24 -right-4 z-20">
                                    <ArrowRight className="w-8 h-8 text-neon-blue/30 group-hover:text-neon-blue/60 transition-colors" />
                                </div>
                            )}

                            {/* Step Card */}
                            <div className="relative overflow-hidden rounded-[2rem] glass-grain p-8 h-full cursor-pointer hover:-translate-y-2 transition-all duration-300 hover:shadow-[0_0_40px_rgba(6,182,212,0.3)]">
                                {/* Step Number */}
                                <div className="absolute top-6 right-6 text-8xl font-black text-white/5 select-none">
                                    {step.number}
                                </div>

                                {/* Icon Container */}
                                <div className={cn(
                                    "relative z-10 w-20 h-20 rounded-2xl flex items-center justify-center bg-gradient-to-br mb-6 shadow-xl group-hover:scale-110 transition-transform duration-300",
                                    step.gradient
                                )}>
                                    <step.icon className="w-10 h-10 text-white" />

                                    {/* Glow effect */}
                                    <div className={cn(
                                        "absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                                        step.bgGlow
                                    )} />
                                </div>

                                {/* Content */}
                                <div className="relative z-10">
                                    <h3 className="text-3xl font-black text-white mb-3">
                                        {step.title}
                                    </h3>
                                    <p className="text-white/60 text-base leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>

                                {/* Background Glow */}
                                <div className={cn(
                                    "absolute bottom-0 right-0 w-48 h-48 blur-[60px] -mr-24 -mb-24 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                    step.bgGlow
                                )} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-16 md:mt-20"
                >
                    <p className="text-white/40 text-sm flex items-center justify-center gap-2 flex-wrap">
                        <Sparkles className="w-4 h-4 text-neon-purple" />
                        <span>Prostota użycia, która uzależnia</span>
                        <Sparkles className="w-4 h-4 text-neon-blue" />
                    </p>
                </motion.div>
            </div>
        </Section>
    );
}
