"use client";

import { motion } from "framer-motion";
import { Volume2, Shield, Sparkles, Battery, Star, Zap } from "lucide-react";
import Section from "./ui/Section";
import { cn } from "@/lib/utils";
import Image from "next/image";
import TextReveal from "./ui/TextReveal";

const features = [
    {
        icon: Volume2,
        title: "Uzależniający click",
        description: "Dźwięk i dotyk, który sprawia, że nie możesz przestać. Mechanizm Blue Switch zapewnia satysfakcjonujące kliknięcie za każdym razem - rozładuj emocje i wycisz się w kilka sekund.",
        gradient: "from-cyan-400 via-cyan-500 to-blue-600",
        bgGlow: "bg-cyan-500/30",
        stat: "∞",
        statLabel: "satysfakcji",
        highlight: "ASMR"
    },
    {
        icon: Sparkles,
        title: "Lepsze skupienie & Produktywność",
        description: "Stymulacja sensoryczna pomaga w koncentracji i zwiększa produktywność. CLAKK to Twój dyskretny towarzysz w pracy i nauce - mniej stresu, więcej efektywności.",
        gradient: "from-fuchsia-400 via-purple-500 to-purple-600",
        bgGlow: "bg-purple-500/30",
        stat: "87%",
        statLabel: "lepsza koncentracja",
        highlight: "FOCUS"
    },
    {
        icon: Shield,
        title: "Szybki relaks & Wyciszenie",
        description: "Chwila klikania = reset nerwów i rozluźnienie całego ciała. Idealny w stresujących sytuacjach - szybko się wycisz i odzyskaj spokój.",
        gradient: "from-emerald-400 via-green-500 to-teal-500",
        bgGlow: "bg-emerald-500/30",
        stat: "30 sek",
        statLabel: "do relaksu",
        highlight: "RELAX"
    },
    {
        icon: Battery,
        title: "Zawsze pod ręką",
        description: "Kompaktowy rozmiar, solidna konstrukcja. Dla każdego - student, profesjonalista, każdy kto potrzebuje błyskawicznego sposobu na stres. Wszędzie ze sobą.",
        gradient: "from-orange-400 via-amber-500 to-yellow-500",
        bgGlow: "bg-amber-500/30",
        stat: "24/7",
        statLabel: "dostępność",
        highlight: "POCKET"
    }
];

export default function Features() {
    return (
        <Section id="features" className="min-h-screen py-16 md:py-24 relative overflow-hidden flex items-center">
            <div className="relative z-10 container mx-auto px-4 w-full">
                {/* Header */}
                <div className="text-center mb-16 md:mb-20 max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 backdrop-blur-sm mb-6 shadow-[0_0_30px_rgba(0,229,255,0.2)]"
                    >
                        <Zap className="w-4 h-4 text-neon-blue" />
                        <span className="text-sm font-bold uppercase tracking-widest text-white">Engineering Excellence</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                        <span className="text-white">Czemu to </span>
                        <TextReveal className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-purple-500 to-neon-pink">
                            działa tak dobrze?
                        </TextReveal>
                    </h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 text-lg md:text-xl max-w-xl mx-auto"
                    >
                        Połączyliśmy psychologię skupienia z inżynierią precyzyjną.
                    </motion.p>
                </div>

                {/* Bento Grid Layout - avec Stagger */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-4 grid-rows-2 gap-4 h-full min-h-[600px]"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-80px" }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.1
                            }
                        }
                    }}
                >
                    {/* 1. ASMR Hero Card (Big) */}
                    <motion.div
                        variants={{
                            hidden: { opacity: 0, y: 20, scale: 0.97 },
                            visible: { opacity: 1, y: 0, scale: 1 }
                        }}
                        className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[2.5rem] glass-grain p-8 flex flex-col justify-between cursor-pointer hover:-translate-y-1 hover:scale-[1.005] transition-transform duration-200"
                    >
                        <div className="relative z-10">
                            <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br mb-6 shadow-xl", features[0].gradient)}>
                                <Volume2 className="w-7 h-7 text-white" />
                            </div>
                            <h3 className="text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
                                {features[0].title}
                            </h3>
                            <p className="text-white/60 text-lg max-w-md">
                                {features[0].description}
                            </p>
                        </div>

                        <div className="relative z-10 flex items-baseline gap-4 mt-8">
                            <span className={cn("text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r", features[0].gradient)}>
                                {features[0].stat}
                            </span>
                            <span className="text-white/40 font-bold uppercase tracking-wider">{features[0].statLabel}</span>
                        </div>

                        {/* Background Deco */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/20 blur-[60px] -mr-32 -mt-32 group-hover:bg-cyan-500/25 transition-colors" />
                        <div className="absolute bottom-10 right-10 opacity-20 group-hover:opacity-40 transition-opacity">
                            <Volume2 className="w-32 h-32 text-white" />
                        </div>
                    </motion.div>

                    {/* 2. RGB Wide Card */}
                    <motion.div
                        initial={{ opacity: 0, x: 15 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.15 }}
                        className="md:col-span-2 md:row-span-1 relative group overflow-hidden rounded-[2.5rem] glass-grain p-8 flex flex-row items-center justify-between cursor-pointer hover:-translate-y-1 transition-transform duration-200"
                    >
                        <div className="relative z-10 max-w-[60%]">
                            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center bg-gradient-to-br mb-4 shadow-lg", features[1].gradient)}>
                                <Sparkles className="w-6 h-6 text-white" />
                            </div>
                            <h3 className="text-2xl font-bold text-white mb-2">{features[1].title}</h3>
                            <p className="text-white/50 text-sm">{features[1].description}</p>
                        </div>

                        <div className="relative z-10 text-right">
                            <div className={cn("text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r", features[1].gradient)}>
                                {features[1].stat}
                            </div>
                            <div className="text-white/30 text-xs font-bold uppercase">{features[1].statLabel}</div>
                        </div>

                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-purple-500/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                    </motion.div>

                    {/* 3. CNC Metal Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-[2.5rem] glass-grain p-6 cursor-pointer hover:-translate-y-1 transition-transform duration-200"
                    >
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br mb-4", features[2].gradient)}>
                            <Shield className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{features[2].title}</h3>
                        <div className={cn("text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r mb-2", features[2].gradient)}>
                            {features[2].stat}
                        </div>
                        <p className="text-white/40 text-xs leading-relaxed">{features[2].description.slice(0, 50)}...</p>
                    </motion.div>

                    {/* 4. Battery Card */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.25 }}
                        className="md:col-span-1 md:row-span-1 relative group overflow-hidden rounded-[2.5rem] glass-grain p-6 cursor-pointer hover:-translate-y-1 transition-transform duration-200"
                    >
                        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br mb-4", features[3].gradient)}>
                            <Battery className="w-5 h-5 text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">{features[3].title}</h3>
                        <div className={cn("text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r mb-2", features[3].gradient)}>
                            {features[3].stat}
                        </div>
                        <p className="text-white/40 text-xs leading-relaxed">{features[3].description.slice(0, 50)}...</p>
                    </motion.div>
                </motion.div>

                {/* Bottom CTA hint */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mt-12 md:mt-16"
                >
                    <p className="text-white/40 text-sm flex items-center justify-center gap-2">
                        <Sparkles className="w-4 h-4 text-neon-purple" />
                        Każda funkcja zaprojektowana z myślą o Twoim komforcie
                        <Sparkles className="w-4 h-4 text-neon-blue" />
                    </p>
                </motion.div>
            </div>
        </Section >
    );
}
