"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Magnetic from "../ui/Magnetic";

export default function CTASection() {

    return (
        <div className="flex flex-col w-full max-w-sm mx-auto lg:mx-0 gap-6 mt-8 lg:mt-10">
            {/* CTAs */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex flex-col w-full gap-4"
            >
                {/* Primary CTA with Magnetic */}
                <Magnetic strength={0.2}>
                    <button
                        className="group relative w-full h-14 md:h-16 flex items-center justify-center gap-3 bg-gradient-to-r from-neon-blue to-[#0099FF] rounded-xl text-white font-bold text-lg tracking-wide uppercase overflow-hidden transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_0_20px_rgba(0,229,255,0.4)] hover:shadow-[0_0_30px_rgba(0,229,255,0.6)] px-12"
                    >
                        <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                        <span className="relative z-10">ZAMÓW CLAKK</span>
                        <ArrowRight className="relative z-10 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                </Magnetic>
            </motion.div>
        </div>
    );
}
