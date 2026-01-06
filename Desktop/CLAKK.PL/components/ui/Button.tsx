"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef, ReactNode } from "react";

interface ButtonProps extends Omit<HTMLMotionProps<"button">, "ref" | "children"> {
    variant?: "primary" | "secondary" | "ghost";
    size?: "sm" | "md" | "lg";
    children?: ReactNode;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
        const baseStyles =
            "relative group overflow-hidden font-black transition-all duration-300 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-wide";

        const variants = {
            primary: cn(
                // Base gradient background
                "bg-gradient-to-r from-neon-blue via-cyan-500 to-neon-blue bg-[length:200%_100%]",
                // Text and border
                "text-white border-t border-white/20",
                // Shadow and glow
                "shadow-[0_0_30px_rgba(6,182,212,0.4)]",
                // Hover effects
                "hover:shadow-[0_0_50px_rgba(6,182,212,0.6)]",
                "hover:bg-[100%_0%]",
                // Shape
                "rounded-2xl"
            ),
            secondary: cn(
                // Glass background
                "backdrop-blur-xl bg-slate-900/60",
                // Border
                "border border-white/10 hover:border-neon-blue/50",
                // Text
                "text-white",
                // Shape and shadow
                "rounded-2xl shadow-xl",
                // Hover
                "hover:-translate-y-1 hover:bg-slate-800/70",
                "hover:shadow-[0_20px_40px_rgba(0,0,0,0.3),0_0_20px_rgba(6,182,212,0.15)]"
            ),
            ghost: cn(
                "text-neon-blue hover:bg-neon-blue/10 rounded-xl",
                "border border-transparent hover:border-neon-blue/30"
            ),
        };

        const sizes = {
            sm: "px-4 py-2 text-sm",
            md: "px-6 py-3 text-base",
            lg: "px-8 py-4 text-lg",
            xl: "px-10 py-5 text-xl font-bold rounded-2xl",
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                {...props}
            >
                {/* Animated shimmer effect for primary */}
                {variant === "primary" && (
                    <>
                        {/* Moving shimmer */}
                        <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12" />

                        {/* Top highlight */}
                        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
                    </>
                )}

                {/* Hover glow ring for secondary */}
                {variant === "secondary" && (
                    <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r from-neon-blue/5 to-neon-purple/5" />
                )}

                {/* Button content */}
                <span className="relative z-10 flex items-center justify-center gap-2">
                    {children}
                </span>

                {/* Ripple effect container */}
                <span className="absolute inset-0 overflow-hidden rounded-2xl">
                    <span className="absolute inset-0 opacity-0 group-active:opacity-100 bg-white/10 transition-opacity duration-150" />
                </span>
            </motion.button>
        );
    }
);

Button.displayName = "Button";

export default Button;
