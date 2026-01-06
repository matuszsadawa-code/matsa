"use client";

import { motion } from "framer-motion";
import { Brain, Clock, Target, TrendingUp, X, Check, AlertCircle } from "lucide-react";
import Section from "./ui/Section";
import { cn } from "@/lib/utils";
import NumberCounter from "./ui/NumberCounter";
import TextReveal from "./ui/TextReveal";
import { useParallax } from "@/lib/hooks/useParallax";

const problems = [
    {
        icon: Brain,
        title: "Nie możesz się skupić?",
        description: "Ciągłe rozpraszanie, scrollowanie, gryźienie paznokci...",
        emoji: "😤",
        color: "from-rose-400 to-red-600"
    },
    {
        icon: Clock,
        title: "Stres w ważnych momentach?",
        description: "Egzamin, prezentacja, rozmowa kwalifikacyjna - to uczucie znasz...",
        emoji: "😰",
        color: "from-orange-400 to-amber-600"
    },
    {
        icon: AlertCircle,
        title: "Nieproduktywne nawyki?",
        description: "Klikanie długopisem, obgryzanie paznokci, wiercenie się na krześle...",
        emoji: "😫",
        color: "from-purple-400 to-fuchsia-600"
    }
];

const statistics = [
    {
        value: 73,
        suffix: "%",
        label: "Polaków cierpi z powodu stresu w pracy",
        source: "CBOS 2024"
    },
    {
        value: 2.5,
        suffix: "M",
        label: "osób w Polsce ma objawy ADHD",
        source: "NFZ 2023",
        decimals: 1
    },
    {
        value: 89,
        suffix: "%",
        label: "userów fidget toys raportuje lepsze skupienie",
        source: "Journal of Abnormal Child Psychology"
    }
];

const beforeAfter = [
    {
        before: "Rozproszenie",
        after: "Skupienie",
        icon: Target
    },
    {
        before: "Napięcie",
        after: "Relaks",
        icon: Brain
    },
    {
        before: "Prokrastynacja",
        after: "Produktywność",
        icon: TrendingUp
    }
];

export default function ProblemSolution() {
    // Parallax for background blobs
    const y1 = useParallax(0.3);
    const y2 = useParallax(0.5);
    const y3 = useParallax(0.4);

    return (
        <Section id="problem-solution" className="min-h-screen py-16 md:py-24 relative overflow-hidden flex items-center">
            {/* Parallax Background Blobs - FIX: Use % instead of fixed px */}
            <motion.div
                style={{ y: y1 }}
                className="absolute top-[10%] left-[5%] w-72 md:w-96 h-72 md:h-96 bg-rose-500/10 rounded-full blur-[120px] pointer-events-none -translate-x-1/2"
            />
            <motion.div
                style={{ y: y2 }}
                className="absolute bottom-[20%] right-[5%] w-80 md:w-[500px] h-80 md:h-[500px] bg-purple-500/10 rounded-full blur-[140px] pointer-events-none translate-x-1/2"
            />
            <motion.div
                style={{ y: y3 }}
                className="absolute top-1/2 left-1/3 w-48 md:w-64 h-48 md:h-64 bg-orange-500/10 rounded-full blur-[100px] pointer-events-none"
            />
            <div className="relative z-10 container mx-auto px-4 w-full">
                {/* Header - "Czy to brzmi znajomo?" */}
                <div className="text-center mb-16 md:mb-20 max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-rose-500/20 to-orange-500/20 border border-rose-500/30 backdrop-blur-sm mb-6 shadow-[0_0_30px_rgba(244,63,94,0.2)]"
                    >
                        <AlertCircle className="w-4 h-4 text-rose-400" />
                        <span className="text-sm font-bold uppercase tracking-widest text-white">Czy to brzmi znajomo?</span>
                    </motion.div>

                    <h2 className="text-4xl md:text-6xl lg:text-7xl font-black mb-6 leading-tight">
                        <span className="text-white">Codzienna </span>
                        <TextReveal className="text-transparent bg-clip-text bg-gradient-to-r from-rose-400 via-orange-500 to-amber-500">
                            walka ze stresem
                        </TextReveal>
                    </h2>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto"
                    >
                        Znamy to uczucie. I dlatego stworzyliśmy CLAKK.
                    </motion.p>
                </div>

                {/* Problem Scenarios Grid - avec Stagger Animation */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={{
                        visible: {
                            transition: {
                                staggerChildren: 0.15
                            }
                        }
                    }}
                >
                    {problems.map((problem, index) => (
                        <motion.div
                            key={index}
                            variants={{
                                hidden: { opacity: 0, y: 40, scale: 0.95 },
                                visible: {
                                    opacity: 1,
                                    y: 0,
                                    scale: 1,
                                    transition: {
                                        type: "spring",
                                        damping: 15,
                                        stiffness: 100
                                    }
                                }
                            }}
                            className="relative group"
                        >
                            <div className="relative overflow-hidden rounded-3xl glass-grain p-8 h-full hover:-translate-y-1 transition-all duration-300 cursor-pointer">
                                {/* Problem Icon */}
                                <div className="flex items-center gap-4 mb-4">
                                    <div className={cn(
                                        "w-14 h-14 rounded-2xl flex items-center justify-center bg-gradient-to-br shadow-xl",
                                        problem.color
                                    )}>
                                        <problem.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <span className="text-4xl">{problem.emoji}</span>
                                </div>

                                <h3 className="text-2xl md:text-3xl font-black text-white mb-3">
                                    {problem.title}
                                </h3>
                                <p className="text-white/50 text-base leading-relaxed">
                                    {problem.description}
                                </p>

                                {/* Hover glow effect */}
                                <div className={cn(
                                    "absolute top-0 right-0 w-40 h-40 blur-[60px] -mr-20 -mt-20 opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                                    problem.color === "from-rose-400 to-red-600" && "bg-rose-500/20",
                                    problem.color === "from-orange-400 to-amber-600" && "bg-orange-500/20",
                                    problem.color === "from-purple-400 to-fuchsia-600" && "bg-purple-500/20"
                                )} />
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Statistics Section */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-20"
                >
                    <div className="glass-grain rounded-[3rem] p-8 md:p-12 relative overflow-hidden">
                        {/* Background decoration */}
                        <div className="absolute top-0 left-0 w-full h-full opacity-30">
                            <div className="absolute top-10 left-10 w-64 h-64 bg-neon-blue/20 rounded-full blur-[100px]" />
                            <div className="absolute bottom-10 right-10 w-64 h-64 bg-neon-purple/20 rounded-full blur-[100px]" />
                        </div>

                        <div className="relative z-10">
                            <h3 className="text-3xl md:text-4xl font-black text-white mb-12 text-center">
                                <TextReveal>Nie jesteś sam(a)</TextReveal> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple">—</span> <TextReveal delay={0.3}>to epidemia</TextReveal>
                            </h3>

                            <motion.div
                                className="grid grid-cols-1 md:grid-cols-3 gap-8"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    visible: {
                                        transition: {
                                            staggerChildren: 0.2,
                                            delayChildren: 0.3
                                        }
                                    }
                                }}
                            >
                                {statistics.map((stat, index) => (
                                    <motion.div
                                        key={index}
                                        variants={{
                                            hidden: { opacity: 0, y: 30 },
                                            visible: { opacity: 1, y: 0 }
                                        }}
                                        className="text-center"
                                    >
                                        <NumberCounter
                                            value={stat.value}
                                            suffix={stat.suffix}
                                            decimals={stat.decimals || 0}
                                            duration={2500}
                                            className="text-5xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose mb-4 inline-block"
                                        />
                                        <div className="text-white/80 text-lg font-semibold mb-2">
                                            {stat.label}
                                        </div>
                                        <div className="text-white/40 text-sm">
                                            {stat.source}
                                        </div>
                                    </motion.div>
                                ))}
                            </motion.div>
                        </div>
                    </div>
                </motion.div>

                {/* Before/After Visualization */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <h3 className="text-3xl md:text-5xl font-black text-white mb-12 text-center">
                        <span className="text-white">Transformacja </span>
                        <TextReveal className="text-transparent bg-clip-text bg-gradient-to-r from-rose-500 via-orange-500 to-emerald-500">
                            w 30 sekund
                        </TextReveal>
                    </h3>

                    <motion.div
                        className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={{
                            visible: {
                                transition: {
                                    staggerChildren: 0.18
                                }
                            }
                        }}
                    >
                        {beforeAfter.map((item, index) => (
                            <motion.div
                                key={index}
                                variants={{
                                    hidden: { opacity: 0, x: -30, rotateY: -15 },
                                    visible: {
                                        opacity: 1,
                                        x: 0,
                                        rotateY: 0,
                                        transition: {
                                            type: "spring",
                                            damping: 12,
                                            stiffness: 100
                                        }
                                    }
                                }}
                                className="relative"
                                style={{ perspective: "1000px" }}
                            >
                                <div className="glass-grain rounded-3xl p-8 relative overflow-hidden group hover:-translate-y-1 transition-all duration-300">
                                    {/* Icon */}
                                    <div className="flex justify-center mb-6">
                                        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-xl">
                                            <item.icon className="w-8 h-8 text-white" />
                                        </div>
                                    </div>

                                    {/* Before */}
                                    <div className="flex items-center gap-3 mb-4 pb-4 border-b border-white/10">
                                        <X className="w-6 h-6 text-rose-500 flex-shrink-0" />
                                        <span className="text-white/50 text-lg line-through">{item.before}</span>
                                    </div>

                                    {/* After */}
                                    <div className="flex items-center gap-3">
                                        <Check className="w-6 h-6 text-emerald-500 flex-shrink-0" />
                                        <span className="text-white text-xl font-bold">{item.after}</span>
                                    </div>

                                    {/* Hover effect */}
                                    <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Solution CTA */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <div className="inline-block glass-grain rounded-[2rem] p-8 md:p-12 relative overflow-hidden group">
                        {/* Animated background */}
                        <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/10 via-neon-purple/10 to-neon-rose/10 opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                        <motion.div
                            animate={{
                                rotate: [0, 360],
                            }}
                            transition={{
                                duration: 20,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent"
                            style={{ transformOrigin: "center" }}
                        />

                        <div className="relative z-10">
                            <p className="text-2xl md:text-3xl font-bold text-white/80 mb-4">
                                Dość walki. Czas na <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-purple font-black">rozwiązanie</span>.
                            </p>
                            <p className="text-white/50 text-lg max-w-xl mx-auto">
                                CLAKK to nie gadżet - to narzędzie do zarządzania stresem i skupieniem.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </div>
        </Section>
    );
}
