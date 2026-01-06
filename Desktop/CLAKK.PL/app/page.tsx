"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Hero from "@/components/HeroSection";
import ProblemSolution from "@/components/ProblemSolution";
import Features from "@/components/Features";
import ProductSelection from "@/components/ProductSelection";
import Reviews from "@/components/Reviews";
import HowItWorks from "@/components/HowItWorks";
import Footer from "@/components/Footer";
import SocialProofWidget from "@/components/SocialProofWidget";
import WhatsAppWidget from "@/components/WhatsAppWidget";
// import ExitIntentPopup from "@/components/ExitIntentPopup"; // Removed
import MobileStickyBuyButton from "@/components/MobileStickyBuyButton";
import LoadingScreen from "@/components/LoadingScreen";
import SpinWheel from "@/components/SpinWheel";
import CookieConsent from "@/components/CookieConsent";
import VideoSection from "@/components/VideoSection";
import FAQ from "@/components/FAQ";

// Firefly particle component - Enhanced
function Firefly({ delay, duration, left, top, size, color }: {
    delay: number;
    duration: number;
    left: string;
    top: string;
    size: number;
    color: string;
}) {
    return (
        <motion.div
            className="absolute rounded-full pointer-events-none"
            style={{
                left,
                top,
                width: size,
                height: size,
                background: `radial-gradient(circle, ${color} 0%, transparent 70%)`,
                willChange: 'transform, opacity',
                boxShadow: `0 0 ${size * 2}px ${color}`,
            }}
            animate={{
                opacity: [0, 1, 0.8, 1, 0],
                y: [0, -80, -120],
                x: [-10, 10, -5, 15, 0],
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "easeInOut",
            }}
        />
    );
}

// Function to generate fireflies array
function generateFireflies() {
    return Array.from({ length: 35 }, (_, i) => ({
        id: i,
        delay: Math.random() * 15,
        duration: 8 + Math.random() * 10,
        left: `${Math.random() * 100}%`,
        top: `${10 + Math.random() * 80}%`,
        size: 3 + Math.random() * 5,
        color: [
            'rgba(0, 229, 255, 0.7)',    // cyan - brighter
            'rgba(168, 85, 247, 0.6)',   // purple - brighter
            'rgba(236, 72, 153, 0.55)',  // pink - brighter
            'rgba(34, 211, 238, 0.65)',  // light cyan - brighter
            'rgba(255, 255, 255, 0.4)',  // white - brighter
            'rgba(124, 58, 237, 0.5)',   // violet
            'rgba(59, 130, 246, 0.55)',  // blue
        ][Math.floor(Math.random() * 7)],
    }));
}

export default function Home() {
    // Generate fireflies only on client side to avoid hydration mismatch
    const [fireflies, setFireflies] = useState<ReturnType<typeof generateFireflies>>([]);

    useEffect(() => {
        setFireflies(generateFireflies());
    }, []);
    return (
        <>
            <LoadingScreen />
            <main className="min-h-screen relative overflow-x-hidden">
                {/* Global Background - Optimized for performance */}
                <div className="fixed inset-0 pointer-events-none z-0 gpu-accelerated">
                    {/* Base gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-[#0A0E27] to-[#1a1f3a]" />

                    {/* Mesh Gradients - Enhanced for depth */}
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/20 rounded-full blur-[120px] opacity-30 animate-pulse-slow" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/20 rounded-full blur-[120px] opacity-30 animate-pulse-slow" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-neon-rose/10 rounded-full blur-[150px] opacity-20 animate-pulse-slow" style={{ animationDelay: '4s' }} />

                    {/* Overlay Texture */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] mix-blend-overlay" />

                    {/* Fireflies Layer */}
                    <div className="absolute inset-0 z-10">
                        {fireflies.map((firefly) => (
                            <Firefly key={firefly.id} {...firefly} />
                        ))}
                    </div>
                </div>

                {/* Content Container */}
                <div className="relative z-10 w-full">
                    <Hero />
                    <ProblemSolution />
                    <Features />
                    <VideoSection />
                    <ProductSelection />
                    <Reviews />
                    <HowItWorks />
                    <FAQ />
                    <Footer />
                </div>
            </main>

            {/* Widgets - Outside main for proper fixed positioning */}
            <SocialProofWidget />
            <WhatsAppWidget />
            {/* ExitIntentPopup Removed */}
            <SpinWheel />
            <MobileStickyBuyButton />
            <CookieConsent />
        </>
    );
}
