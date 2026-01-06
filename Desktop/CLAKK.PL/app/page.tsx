"use client";

import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import Hero from "@/components/HeroSection";
import ProblemSolution from "@/components/ProblemSolution";
import ProductSelection from "@/components/ProductSelection";
import Footer from "@/components/Footer";
import CartWidget from "@/components/CartWidget";
import MobileStickyBuyButton from "@/components/MobileStickyBuyButton";
import CookieConsent from "@/components/CookieConsent";

// Lazy load below-the-fold components
const Features = dynamic(() => import("@/components/Features"), { ssr: false });
const VideoSection = dynamic(() => import("@/components/VideoSection"), { ssr: false });
const Reviews = dynamic(() => import("@/components/Reviews"), { ssr: false });
const HowItWorks = dynamic(() => import("@/components/HowItWorks"), { ssr: false });
const FAQ = dynamic(() => import("@/components/FAQ"), { ssr: false });

// Lazy load non-critical widgets
const SocialProofWidget = dynamic(() => import("@/components/SocialProofWidget"), { ssr: false });
const SpinWheel = dynamic(() => import("@/components/SpinWheel"), { ssr: false });

// Firefly particle component - OPTIMIZED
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
            }}
            animate={{
                opacity: [0, 0.8, 0.6, 0.8, 0],
                y: [0, -80, -120],
                x: [-10, 10, -5, 15, 0],
            }}
            transition={{
                duration,
                delay,
                repeat: Infinity,
                ease: "linear", // Changed from easeInOut for better performance
                repeatType: "loop"
            }}
        />
    );
}

// Function to generate fireflies array - OPTIMIZED (reduced from 35 to 15)
function generateFireflies() {
    return Array.from({ length: 15 }, (_, i) => ({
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
    const [shouldReduceMotion, setShouldReduceMotion] = useState(false);

    useEffect(() => {
        // Check for reduced motion preference
        const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
        setShouldReduceMotion(mediaQuery.matches);

        // Only generate fireflies if user doesn't prefer reduced motion
        if (!mediaQuery.matches) {
            setFireflies(generateFireflies());
        }
    }, []);
    return (
        <>
            <main className="min-h-screen relative overflow-x-hidden">
                {/* Global Background - Optimized for performance */}
                <div className="fixed inset-0 pointer-events-none z-0 gpu-accelerated">
                    {/* Base gradient */}
                    <div className="absolute inset-0 bg-gradient-to-b from-[#050816] via-[#0A0E27] to-[#1a1f3a]" />

                    {/* Mesh Gradients - Optimized blur for performance */}
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-neon-blue/15 rounded-full blur-[80px] opacity-25 animate-pulse-slow" />
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-neon-purple/15 rounded-full blur-[80px] opacity-25 animate-pulse-slow" style={{ animationDelay: '2s' }} />
                    <div className="absolute top-[40%] left-[30%] w-[40%] h-[40%] bg-neon-rose/8 rounded-full blur-[100px] opacity-15 animate-pulse-slow" style={{ animationDelay: '4s' }} />

                    {/* Overlay Texture */}
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-[0.03] mix-blend-overlay" />

                    {/* Fireflies Layer - Only if motion not reduced */}
                    {!shouldReduceMotion && (
                        <div className="absolute inset-0 z-10">
                            {fireflies.map((firefly) => (
                                <Firefly key={firefly.id} {...firefly} />
                            ))}
                        </div>
                    )}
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
            <CartWidget />
            {/* ExitIntentPopup Removed */}
            <SpinWheel />
            <MobileStickyBuyButton />
            <CookieConsent />
        </>
    );
}
