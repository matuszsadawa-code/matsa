"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Star } from "lucide-react";
import CTASection from "./CTASection";

export default function MobileCTA() {
    return (
        <div className="flex flex-col items-center text-center w-full max-w-md mx-auto lg:hidden">
            {/* Social Proof Compact */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-3 mb-3"
            >
                <div className="flex -space-x-3">
                    {[
                        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop",
                        "https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100&auto=format&fit=crop"
                    ].map((img, i) => (
                        <div key={i} className="relative w-9 h-9 rounded-full border-2 border-[#050816] bg-slate-800 flex items-center justify-center overflow-hidden z-[10]">
                            <Image
                                src={img}
                                alt={`Customer ${i + 1}`}
                                width={36}
                                height={36}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ))}
                </div>
                <div className="flex flex-col items-start translate-x-1">
                    <div className="flex text-yellow-400">
                        {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-3.5 h-3.5 fill-current" />)}
                    </div>
                    <span className="text-[11px] md:text-xs text-slate-400 font-medium tracking-tight">
                        Zaufało nam <span className="text-white font-bold">3,000+ osób</span>
                    </span>
                </div>
            </motion.div>

            {/* CTA Section */}
            <CTASection />
        </div>
    );
}
