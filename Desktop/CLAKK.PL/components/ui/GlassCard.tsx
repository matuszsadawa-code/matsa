"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps extends Omit<HTMLMotionProps<"div">, "ref" | "children"> {
    variant?: "default" | "premium" | "neon" | "solid";
    glowBorder?: boolean;
    hoverLift?: boolean;
    hoverGlow?: boolean;
    children?: ReactNode;
}

export default function GlassCard({
    className,
    variant = "default",
    glowBorder = false,
    hoverLift = true,
    hoverGlow = true,
    children,
    ...props
}: GlassCardProps) {
    const variants = {
        default: cn(
            "backdrop-blur-xl bg-slate-900/40",
            "border border-white/10",
            "shadow-xl"
        ),
        premium: cn(
            "backdrop-blur-xl",
            "bg-gradient-to-br from-slate-900/60 via-slate-900/40 to-slate-800/30",
            "border border-white/10",
            "shadow-2xl",
            // Inner shine
            "before:absolute before:inset-0 before:rounded-[inherit]",
            "before:bg-gradient-to-br before:from-white/5 before:to-transparent",
            "before:pointer-events-none"
        ),
        neon: cn(
            "backdrop-blur-xl bg-slate-900/50",
            "border-2 border-neon-blue/50",
            "shadow-[0_0_30px_rgba(6,182,212,0.2)]"
        ),
        solid: cn(
            "bg-slate-800/80",
            "border border-white/5",
            "shadow-lg"
        ),
    };

    return (
        <motion.div
            whileHover={hoverLift ? { y: -6, transition: { duration: 0.3 } } : {}}
            className={cn(
                // Base styles
                "relative rounded-2xl p-6 transition-all duration-300 overflow-hidden",
                // Variant styles
                variants[variant],
                // Hover effects
                hoverGlow && "hover:border-neon-blue/30 hover:shadow-[0_0_40px_rgba(6,182,212,0.15)]",
                // Glow border
                glowBorder && "border-neon-blue shadow-[0_0_30px_rgba(6,182,212,0.3)]",
                className
            )}
            {...props}
        >
            {/* Shine effect on hover */}
            <div
                className="absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                    background: "linear-gradient(105deg, transparent 40%, rgba(255, 255, 255, 0.03) 45%, rgba(255, 255, 255, 0.05) 50%, rgba(255, 255, 255, 0.03) 55%, transparent 60%)",
                }}
            />

            {/* Content */}
            <div className="relative z-10">
                {children}
            </div>
        </motion.div>
    );
}
