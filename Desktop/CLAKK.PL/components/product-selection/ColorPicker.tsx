"use client";

import { motion } from "framer-motion";
import { ColorOption } from "@/data/productData";

interface ColorPickerProps {
    colors: ColorOption[];
    selectedIndex: number;
    onSelect: (index: number) => void;
}

export default function ColorPicker({
    colors,
    selectedIndex,
    onSelect
}: ColorPickerProps) {
    return (
        <div className="space-y-4">
            <h3 className="text-lg font-semibold text-white/90">
                Wybierz Kolor
            </h3>

            {/* Color Swatches */}
            <div className="flex flex-wrap gap-3 justify-center sm:justify-start">
                {colors.map((color, index) => {
                    const isSelected = selectedIndex === index;

                    return (
                        <motion.button
                            key={color.id}
                            onClick={() => onSelect(index)}
                            className="relative group"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                            aria-label={`Wybierz kolor ${color.name}`}
                        >
                            {/* Outer ring (glow effect when selected) */}
                            <motion.div
                                className={`absolute inset-0 rounded-full -m-1 ${isSelected ? 'opacity-100' : 'opacity-0'
                                    }`}
                                animate={{
                                    opacity: isSelected ? [0.5, 1, 0.5] : 0,
                                    scale: isSelected ? [1, 1.1, 1] : 1,
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    ease: "easeInOut"
                                }}
                                style={{
                                    background: `radial-gradient(circle, ${color.hex}80 0%, transparent 70%)`,
                                    filter: 'blur(8px)'
                                }}
                            />

                            {/* Main color circle */}
                            <div
                                className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-full transition-all duration-300 ${isSelected
                                    ? 'ring-4 ring-white shadow-[0_0_20px_rgba(255,255,255,0.5)]'
                                    : 'ring-2 ring-white/20 group-hover:ring-white/40'
                                    }`}
                                style={{ backgroundColor: color.hex }}
                            >
                                {/* Checkmark when selected */}
                                {isSelected && (
                                    <motion.div
                                        className="absolute inset-0 flex items-center justify-center"
                                        initial={{ scale: 0, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ type: "spring", stiffness: 500, damping: 25 }}
                                    >
                                        <svg
                                            className="w-6 h-6 text-white drop-shadow-lg"
                                            fill="currentColor"
                                            viewBox="0 0 20 20"
                                            style={{
                                                filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.5))'
                                            }}
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                    </motion.div>
                                )}

                                {/* Hover effect overlay */}
                                <div className="absolute inset-0 rounded-full bg-white/0 group-hover:bg-white/10 transition-all duration-300" />
                            </div>

                            {/* Tooltip on hover */}
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2 py-1 bg-slate-900/90 rounded text-xs text-white whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                                {color.name}
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            {/* Selected color name and stock info */}
            <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center sm:text-left space-y-1"
            >
                <div className="flex items-center justify-center sm:justify-start gap-3">
                    <p className="text-sm text-white/60">Wybrany kolor:</p>
                    {colors[selectedIndex].stock < 10 && (
                        <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-bold bg-orange-500/20 text-orange-400 border border-orange-500/30 animate-pulse">
                            🔥 Ostatnie sztuki!
                        </span>
                    )}
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-4">
                    <p className="text-lg font-semibold text-white">
                        {colors[selectedIndex].name}
                    </p>
                    <div className="h-4 w-px bg-white/20" />
                    <p className={`text-sm font-medium ${colors[selectedIndex].stock < 5 ? 'text-red-400' : 'text-green-400'
                        }`}>
                        Dostępne: {colors[selectedIndex].stock} szt.
                    </p>
                </div>
            </motion.div>
        </div>
    );
}
