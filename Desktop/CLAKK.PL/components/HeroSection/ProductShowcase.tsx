"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import Image from "next/image";
import { useMemo } from "react";

export default function ProductShowcase() {
    const { scrollY } = useScroll();
    const scrollEffectY = useTransform(scrollY, [0, 500], [0, 40]);

    // Mouse tilt effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 100, damping: 20 });
    const mouseYSpring = useSpring(y, { stiffness: 100, damping: 20 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["8deg", "-8deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-8deg", "8deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    // Memoize particles for performance
    const particles = useMemo(() => [
        { left: '25%', top: '30%', delay: 0 },
        { left: '75%', top: '60%', delay: 1 },
        { left: '40%', top: '70%', delay: 2 },
        { left: '60%', top: '25%', delay: 1.5 },
    ], []);

    return (
        <div
            className="relative w-full flex items-center justify-center perspective-[1000px]"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
        >
            {/* Particles System - Reduced for performance */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                {particles.map((p, i) => (
                    <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white/40 rounded-full"
                        style={{ left: p.left, top: p.top, willChange: 'transform, opacity' }}
                        animate={{
                            y: [0, -12, 0],
                            opacity: [0.2, 0.6, 0.2],
                        }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            delay: p.delay,
                            ease: "easeInOut",
                        }}
                    />
                ))}
            </div>

            <motion.div
                style={{
                    y: scrollEffectY,
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d",
                    willChange: 'transform',
                }}
                className="relative w-full max-w-[400px] lg:max-w-[480px]"
            >
                {/* Dynamic Glow Background - Simplified */}
                <motion.div
                    animate={{ opacity: [0.4, 0.55, 0.4] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute inset-0 -inset-x-8 -inset-y-8 bg-gradient-radial from-neon-blue/25 via-neon-purple/15 to-transparent rounded-full blur-[60px]"
                    style={{ transform: "translateZ(-50px)", willChange: 'opacity' }}
                />

                {/* Product Container - Gentle Float */}
                <motion.div
                    animate={{
                        y: [-6, 6, -6],
                    }}
                    transition={{
                        duration: 6,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className="relative z-10"
                    style={{ transform: "translateZ(50px)", willChange: 'transform' }}
                >
                    <div className="relative w-full aspect-[4/3] drop-shadow-[0_15px_40px_rgba(0,229,255,0.25)]">
                        <Image
                            src="/products/CLAKK-LED/S495aa80ed9c4452dbcf172798429f2e60.jpg_960x960q75.jpg_.png"
                            alt="CLAKK Mechanical Keychain RGB"
                            fill
                            className="object-contain"
                            priority
                            sizes="(max-width: 768px) 90vw, 480px"
                        />
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}
