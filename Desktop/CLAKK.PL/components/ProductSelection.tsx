"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { productConfig } from "@/data/productData";
import ModelSelector from "./product-selection/ModelSelector";
import ColorPicker from "./product-selection/ColorPicker";
import ProductPreview from "./product-selection/ProductPreview";
import PurchaseSummary from "./product-selection/PurchaseSummary";

export default function ProductSelection() {
    const [hasLED, setHasLED] = useState(true); // Default to LED variant
    const [selectedColorIndex, setSelectedColorIndex] = useState(0); // Default to first color

    const currentPrice = hasLED ? productConfig.prices.LED : productConfig.prices.noLED;
    const currentColor = productConfig.colors[selectedColorIndex];
    const currentImage = hasLED ? currentColor.imageLED : currentColor.imageNoLED;
    const modelName = hasLED ? "CLAKK LED" : "CLAKK Standard";

    return (
        <section id="product" className="relative py-20 sm:py-32 px-4 sm:px-6 overflow-hidden">
            <div className="max-w-7xl mx-auto relative">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16"
                >
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="inline-block px-4 py-2 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-semibold mb-4"
                    >
                        KONFIGURUJ SWÓJ CLAKK
                    </motion.span>

                    <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
                        <span className="bg-gradient-to-r from-white via-white to-white/80 bg-clip-text text-transparent">
                            Wybierz Idealny
                        </span>
                        <br />
                        <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose bg-clip-text text-transparent">
                            Wariant Dla Siebie
                        </span>
                    </h2>

                    <p className="text-lg sm:text-xl text-white/60 max-w-2xl mx-auto">
                        Dostosuj CLAKK do swojego stylu – wybierz wariant z LED lub klasyczny,
                        oraz swój ulubiony kolor
                    </p>
                </motion.div>

                {/* Main Product Configuration Grid */}
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                    {/* Left Column: Product Preview */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="lg:sticky lg:top-24"
                    >
                        <ProductPreview
                            imageSrc={currentImage}
                            alt={`CLAKK ${modelName} - ${currentColor.name}`}
                            hasLED={hasLED}
                            colorName={currentColor.name}
                        />
                    </motion.div>

                    {/* Right Column: Configuration Options */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="space-y-8"
                    >
                        {/* Step 1: Model Selection */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple flex items-center justify-center text-white font-bold text-sm">
                                    1
                                </div>
                                <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                            </div>

                            <ModelSelector
                                hasLED={hasLED}
                                onSelect={setHasLED}
                                priceNoLED={productConfig.prices.noLED}
                                priceLED={productConfig.prices.LED}
                                currency={productConfig.currency}
                            />
                        </motion.div>

                        {/* Step 2: Color Selection */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.5 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-purple to-neon-rose flex items-center justify-center text-white font-bold text-sm">
                                    2
                                </div>
                                <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                            </div>

                            <ColorPicker
                                colors={productConfig.colors}
                                selectedIndex={selectedColorIndex}
                                onSelect={setSelectedColorIndex}
                            />
                        </motion.div>

                        {/* Step 3: Purchase Summary */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.6 }}
                        >
                            <div className="flex items-center gap-3 mb-4">
                                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-neon-rose to-neon-blue flex items-center justify-center text-white font-bold text-sm">
                                    3
                                </div>
                                <div className="h-px flex-1 bg-gradient-to-r from-white/20 to-transparent" />
                            </div>

                            <PurchaseSummary
                                modelName={modelName}
                                colorName={currentColor.name}
                                price={currentPrice}
                                currency={productConfig.currency}
                                hasLED={hasLED}
                            />
                        </motion.div>
                    </motion.div>
                </div>

                {/* Decorative elements - FIX: Prevent overflow */}
                <motion.div
                    className="absolute top-0 left-0 w-32 md:w-40 h-32 md:h-40 bg-neon-blue/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    animate={{
                        scale: [1, 1.2, 1],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
                <motion.div
                    className="absolute bottom-0 right-0 w-32 md:w-40 h-32 md:h-40 bg-neon-purple/20 rounded-full blur-3xl translate-x-1/2 translate-y-1/2 pointer-events-none"
                    animate={{
                        scale: [1.2, 1, 1.2],
                        opacity: [0.3, 0.5, 0.3],
                    }}
                    transition={{
                        duration: 8,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            </div>
        </section>
    );
}
