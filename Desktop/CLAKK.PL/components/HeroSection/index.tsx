"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { Heart, Zap, Brain, TrendingUp, Menu, X, Sparkles, Play } from "lucide-react";
import ProductShowcase from "./ProductShowcase";
import ContentStack from "./ContentStack";
import ScrollIndicator from "./ScrollIndicator";
import { cn } from "@/lib/utils";
import Magnetic from "../ui/Magnetic";
import { useParallax } from "@/lib/hooks/useParallax";
import VideoModal from "../ui/VideoModal";

const benefits = [
    {
        id: "stress",
        icon: Heart,
        gradient: "from-rose-500 to-pink-600",
        stat: "MNIEJ",
        label: "stresu",
        particles: ['❤️', '💗', '✨']
    },
    {
        id: "focus",
        icon: Brain,
        gradient: "from-violet-500 to-purple-600",
        stat: "LEPSZE",
        label: "skupienie",
        particles: ['🧠', '⚡', '💜']
    },
    {
        id: "relax",
        icon: Zap,
        gradient: "from-cyan-400 to-blue-600",
        stat: "SZYBKI",
        label: "relaks",
        particles: ['⚡', '💙', '✨']
    },
    {
        id: "productivity",
        icon: TrendingUp,
        gradient: "from-emerald-400 to-green-600",
        stat: "WIĘKSZA",
        label: "produktywność",
        particles: ['📈', '💚', '🚀']
    },
];

export default function Hero() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [videoModalOpen, setVideoModalOpen] = useState(false);
    const { scrollYProgress } = useScroll();
    const sectionRef = useRef<HTMLElement>(null);

    // Parallax effects - różne prędkości dla depth perception
    const yContent = useParallax(0.2);  // Content moves slower
    const yProduct = useParallax(0.4);  // Product moves even slower (more depth)
    const yBenefits = useParallax(0.35); // Benefits intermediate

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section ref={sectionRef} className="relative w-full min-h-[100dvh] overflow-x-hidden overflow-y-visible flex flex-col pt-11">

            {/* Background Video Layer */}
            <div className="absolute inset-0 z-0 overflow-hidden">
                {/* Video element - wymaga pliku /public/videos/hero-bg.mp4 lub .webm */}
                {/* Dynamic Gradient Background instead of missing video */}
                <div
                    className="absolute inset-0 w-full h-full opacity-[0.15]"
                    style={{
                        background: 'radial-gradient(circle at 50% 50%, rgba(76, 29, 149, 0.4) 0%, transparent 60%)',
                        filter: 'blur(100px)',
                    }}
                />

                {/* Gradient overlay to blend video with background */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#050816]/60 via-[#0A0E27]/40 to-[#0A0E27]/80" />

                {/* Additional vignette for depth */}
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,rgba(5,8,22,0.5)_100%)]" />
            </div>

            {/* Navigation Bar with Overlaid Logo */}
            <div className="relative w-full sticky top-0 z-50">
                {/* Navbar Bar - Premium Glassmorphism */}
                <motion.nav
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className={cn(
                        "relative transition-all duration-500 border-b",
                        scrolled
                            ? "bg-[#050816]/90 backdrop-blur-2xl border-white/5 shadow-[0_8px_32px_rgba(0,0,0,0.4)] py-2"
                            : "bg-transparent border-transparent py-4"
                    )}
                >
                    {/* Shimmer line on the bottom of navbar when scrolled */}
                    {scrolled && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent z-10"
                        />
                    )}

                    {/* Scroll Progress Bar */}
                    <motion.div
                        className="absolute bottom-[-1px] left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 z-20"
                        style={{
                            width: useTransform(scrollYProgress, [0, 0.3], ['0%', '100%']),
                        }}
                    />

                    {/* Nav content */}
                    <div className="relative max-w-7xl mx-auto px-6 md:px-12">
                        <div className="flex items-center justify-between">
                            {/* Logo - Premium Horizontal */}
                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.8 }}
                                className="flex items-center"
                            >
                                <motion.a
                                    href="#"
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="block relative group"
                                >
                                    {/* Substantial glow behind logo on hover */}
                                    <div className="absolute -inset-4 bg-cyan-400/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                                    <div className="absolute -inset-2 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-75" />

                                    <div className="relative w-[140px] h-[40px] md:w-[180px] md:h-[54px] transition-transform duration-300 group-hover:drop-shadow-[0_0_15px_rgba(6,182,212,0.4)]">
                                        <Image
                                            src="/images/logo.png"
                                            alt="CLAKK Logo"
                                            fill
                                            className="object-contain"
                                            priority
                                        />
                                    </div>
                                </motion.a>
                            </motion.div>

                            {/* Center/Right links for Desktop */}
                            <div className="hidden md:flex items-center gap-8">
                                <div className="flex items-center gap-8 mr-4">
                                    <NavLink href="#reviews" gradient="from-cyan-400 to-blue-500">
                                        Opinie
                                    </NavLink>
                                    <NavLink href="#features" gradient="from-cyan-400 to-blue-500">
                                        Funkcje
                                    </NavLink>
                                    <NavLink href="#faq" gradient="from-purple-400 to-pink-500">
                                        FAQ
                                    </NavLink>
                                    <NavLink href="#product" gradient="from-purple-400 to-pink-500">
                                        Cennik
                                    </NavLink>
                                </div>

                                {/* Mini Cart Icon */}
                                <motion.button
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.9 }}
                                    className="relative p-2 mr-2 text-white/80 hover:text-white transition-colors"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <circle cx="8" cy="21" r="1" />
                                        <circle cx="19" cy="21" r="1" />
                                        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
                                    </svg>
                                    {/* Badge */}
                                    <span className="absolute -top-1 -right-1 w-4 h-4 bg-neon-rose rounded-full flex items-center justify-center text-[10px] font-bold text-white animate-pulse">
                                        2
                                    </span>
                                </motion.button>

                                {/* CTA Button - Premium with Magnetic Effect */}
                                <Magnetic strength={0.3}>
                                    <motion.a
                                        href="#product"
                                        whileHover={{ scale: 1.03, y: -1 }}
                                        whileTap={{ scale: 0.98 }}
                                        className="relative group px-6 py-2.5 rounded-xl text-sm font-bold text-white overflow-hidden flex items-center justify-center min-w-[120px] bg-gradient-to-r from-cyan-500 via-blue-600 to-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:shadow-[0_0_30px_rgba(6,182,212,0.5)] transition-shadow duration-300"
                                    >
                                        {/* Shimmer effect on hover only */}
                                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 overflow-hidden">
                                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
                                        </div>

                                        <span className="relative flex items-center gap-2">
                                            Kup teraz
                                            <svg
                                                className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                                stroke="currentColor"
                                            >
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                                            </svg>
                                        </span>
                                    </motion.a>
                                </Magnetic>
                            </div>

                            {/* Mobile: burger menu */}
                            <div className="md:hidden ml-auto">
                                <motion.button
                                    whileTap={{ scale: 0.95 }}
                                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                    className="p-2 rounded-lg bg-white/5 border border-white/10 text-white/70 hover:text-white hover:bg-white/10 transition-all"
                                >
                                    {mobileMenuOpen ? (
                                        <X className="w-6 h-6" />
                                    ) : (
                                        <Menu className="w-6 h-6" />
                                    )}
                                </motion.button>
                            </div>
                        </div>
                    </div>

                    {/* Bottom gradient line */}
                    <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
                </motion.nav>

                {/* Mobile Menu - Dropdown */}
                <motion.div
                    initial={false}
                    animate={mobileMenuOpen ? { opacity: 1, height: 'auto' } : { opacity: 0, height: 0 }}
                    className="relative md:hidden overflow-hidden backdrop-blur-2xl bg-[#050816]/95 border-t border-white/5"
                >
                    <div className="max-w-7xl mx-auto px-6 py-4 space-y-2">
                        <MobileNavLink href="#reviews" onClick={() => setMobileMenuOpen(false)}>
                            Opinie
                        </MobileNavLink>
                        <MobileNavLink href="#features" onClick={() => setMobileMenuOpen(false)}>
                            Funkcje
                        </MobileNavLink>
                        <MobileNavLink href="#faq" onClick={() => setMobileMenuOpen(false)}>
                            FAQ
                        </MobileNavLink>
                        <MobileNavLink href="#product" onClick={() => setMobileMenuOpen(false)}>
                            Cennik
                        </MobileNavLink>
                        <motion.a
                            href="#product"
                            onClick={() => setMobileMenuOpen(false)}
                            whileTap={{ scale: 0.98 }}
                            className="block w-full mt-4 px-6 py-3 rounded-xl text-center text-sm font-bold text-white bg-gradient-to-r from-cyan-500 to-blue-600"
                        >
                            Kup teraz
                        </motion.a>
                    </div>
                </motion.div>

            </div>

            {/* Main Content */}
            <div className="relative z-10 flex-grow flex items-center w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
                <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">

                    {/* Content Column - 5 cols - avec Parallax */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ y: yContent }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="order-1 lg:order-1 lg:col-span-5 flex justify-center lg:justify-start"
                    >
                        <ContentStack />
                    </motion.div>

                    {/* Product Column - 7 cols */}
                    <div className="order-2 lg:order-2 lg:col-span-7 flex flex-col items-center">

                        {/* Video CTA - Floating above product - CLOSER */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ y: yProduct }} // Synced parallax
                            transition={{ delay: 0.4 }}
                            className="relative z-20 -mb-6" // Negative margin to push down closer to product
                        >
                            <motion.button
                                onClick={() => setVideoModalOpen(true)}
                                whileHover={{ scale: 1.05, y: -2 }}
                                whileTap={{ scale: 0.95 }}
                                className="group relative px-6 py-3 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-xl border border-white/20 hover:border-neon-blue/50 transition-all duration-300 shadow-lg hover:shadow-neon-blue/20"
                            >
                                {/* Glow effect */}
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-neon-blue/0 via-neon-blue/10 to-neon-purple/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-xl" />

                                <div className="relative flex items-center gap-3">
                                    {/* Play icon with pulse animation */}
                                    <motion.div
                                        animate={{ scale: [1, 1.1, 1] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-lg shadow-neon-blue/30"
                                    >
                                        <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                                    </motion.div>

                                    <div className="text-left">
                                        <div className="text-white font-bold text-sm md:text-base">
                                            Zobacz Wideo
                                        </div>
                                        <div className="text-white/60 text-xs">
                                            Jak działa CLAKK
                                        </div>
                                    </div>
                                </div>
                            </motion.button>
                        </motion.div>

                        {/* Product - Positioned higher - avec Parallax */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            style={{ y: yProduct }}
                            transition={{ duration: 0.8, delay: 0.2, type: "spring" }}
                            className="w-full relative z-10"
                        >
                            <ProductShowcase />
                        </motion.div>

                        {/* Benefit Cards - Premium with particles - COMPACT & CLOSER */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            style={{ y: yProduct }} // Synced parallax with product to stay close
                            transition={{ delay: 0.5, duration: 0.6 }}
                            className="w-full max-w-md -mt-12 relative z-20" // Negative margin to pull up
                        >
                            <div className="relative p-0.5 rounded-2xl bg-gradient-to-r from-white/10 via-white/5 to-white/10">
                                {/* Animated border glow */}
                                <motion.div
                                    className="absolute inset-0 rounded-2xl blur-xl"
                                    animate={{
                                        opacity: [0.3, 0.6, 0.3],
                                    }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    style={{
                                        background: "linear-gradient(90deg, rgba(6,182,212,0.3), rgba(168,85,247,0.3), rgba(236,72,153,0.3), rgba(6,182,212,0.3))",
                                        backgroundSize: "200% 100%",
                                    }}
                                />

                                <div className="relative grid grid-cols-4 gap-0.5 p-0.5 rounded-2xl bg-[#0A0E27]/90 backdrop-blur-xl">
                                    {benefits.map((benefit, index) => {
                                        const Icon = benefit.icon;
                                        return (
                                            <BenefitCard
                                                key={benefit.id}
                                                benefit={benefit}
                                                index={index}
                                                Icon={Icon}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </div>

            <ScrollIndicator />

            {/* Bottom fade */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#0A0E27] to-transparent pointer-events-none" />

            {/* Video Modal */}
            <VideoModal
                isOpen={videoModalOpen}
                onClose={() => setVideoModalOpen(false)}
                videoUrl="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                title="CLAKK - Mechaniczny Brelok Antystresowy"
            />
        </section>
    );
}

// Navigation Link Component with magnetic hover
function NavLink({ href, gradient, children }: { href: string; gradient: string; children: React.ReactNode }) {
    return (
        <motion.a
            href={href}
            className="group relative text-sm font-semibold text-white/70 hover:text-white transition-colors duration-300"
            whileHover={{ y: -2 }}
            whileTap={{ y: 0 }}
        >
            {children}
            <motion.span
                className={cn("absolute -bottom-1 left-0 h-0.5 bg-gradient-to-r", gradient)}
                initial={{ width: 0 }}
                whileHover={{ width: '100%' }}
                transition={{ duration: 0.3 }}
            />
        </motion.a>
    );
}

// Mobile Navigation Link
function MobileNavLink({ href, onClick, children }: { href: string; onClick: () => void; children: React.ReactNode }) {
    return (
        <motion.a
            href={href}
            onClick={onClick}
            whileTap={{ scale: 0.98 }}
            className="block px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/5 transition-all font-medium"
        >
            {children}
        </motion.a>
    );
}

// Optimized Benefit Card - CSS-only hover effects
function BenefitCard({ benefit, index, Icon }: { benefit: typeof benefits[0]; index: number; Icon: any }) {

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 + index * 0.1, duration: 0.3 }}
            className="group relative"
        >
            <div className="relative p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.06] border border-white/[0.05] hover:border-white/[0.15] transition-all duration-200 overflow-hidden hover:scale-[1.02] hover:-translate-y-0.5">
                {/* Gradient glow on hover - CSS only */}
                <div className={cn(
                    "absolute inset-0 bg-gradient-to-br rounded-xl blur-md opacity-0 group-hover:opacity-15 transition-opacity duration-200",
                    benefit.gradient
                )} />

                <div className="relative flex flex-col items-center text-center gap-1.5">
                    <div
                        className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center transition-transform duration-200 group-hover:scale-105",
                            `bg-gradient-to-br ${benefit.gradient}`
                        )}
                    >
                        <Icon className="w-4 h-4 text-white" />
                    </div>
                    <span
                        className={cn(
                            "text-base font-black text-transparent bg-clip-text bg-gradient-to-r transition-transform duration-200 group-hover:scale-105",
                            benefit.gradient
                        )}
                    >
                        {benefit.stat}
                    </span>
                    <span className="text-[8px] text-white/40 uppercase tracking-wider">
                        {benefit.label}
                    </span>
                </div>
            </div>
        </motion.div>
    );
}
