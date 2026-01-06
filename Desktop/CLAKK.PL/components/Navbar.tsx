"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Zap, ShoppingCart, Menu, X } from "lucide-react";
import Button from "./ui/Button";
import { cn } from "@/lib/utils";
import { PrimaryLogo } from "./Logo";
import { useCart } from "@/lib/context/CartContext";
import { scrollToSection } from "@/lib/utils/navigation";

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const { toggleCart, cartCount } = useCart();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Block body scroll when mobile menu is open
    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [mobileMenuOpen]);

    const navLinks = [
        { href: "#features", label: "O Produkcie" },
        { href: "#product", label: "Ceny" },
        { href: "#reviews", label: "Opinie" },
        { href: "#faq", label: "FAQ" },
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={cn(
                    "fixed top-[44px] left-0 right-0 z-50 transition-all duration-500",
                    scrolled
                        ? "glass-premium shadow-2xl border-b border-white/5"
                        : "bg-transparent"
                )}
            >
                {/* Progress bar */}
                <ScrollProgress />

                <div className="container mx-auto px-4 md:px-6 max-w-7xl">
                    <div className="flex items-center justify-between h-16 md:h-20">
                        <motion.a
                            href="#"
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            className="flex items-center"
                        >
                            <PrimaryLogo size={180} withTagline={true} />
                        </motion.a>

                        {/* Desktop Navigation */}
                        <div className="hidden md:flex items-center gap-8">
                            {navLinks.map((link) => (
                                <motion.a
                                    key={link.href}
                                    href={link.href}
                                    onClick={(e) => {
                                        e.preventDefault();
                                        scrollToSection(link.href.substring(1));
                                    }}
                                    whileHover={{ y: -2 }}
                                    className="relative text-white/70 hover:text-white transition-colors font-medium group cursor-pointer"
                                >
                                    {link.label}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-neon-blue to-neon-purple group-hover:w-full transition-all duration-300" />
                                </motion.a>
                            ))}
                        </div>

                        {/* CTA Buttons */}
                        <div className="flex items-center gap-3">
                            <Button size="sm" className="hidden md:flex shadow-glow-sm">
                                Kup Teraz
                            </Button>

                            {/* Mobile menu button */}
                            <motion.button
                                whileTap={{ scale: 0.9 }}
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                className="md:hidden w-10 h-10 rounded-xl glass flex items-center justify-center text-white"
                            >
                                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                            </motion.button>
                        </div>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Backdrop */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: mobileMenuOpen ? 1 : 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => setMobileMenuOpen(false)}
                className={cn(
                    "fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden",
                    mobileMenuOpen ? "pointer-events-auto" : "pointer-events-none"
                )}
            />

            {/* Mobile Menu Drawer */}
            <motion.div
                initial={{ x: "100%" }}
                animate={{ x: mobileMenuOpen ? 0 : "100%" }}
                transition={{ type: "spring", damping: 30, stiffness: 300 }}
                className={cn(
                    "fixed top-0 right-0 bottom-0 w-[280px] z-50 md:hidden",
                    "glass-premium border-l border-white/10",
                    "flex flex-col"
                )}
            >
                {/* Menu Header */}
                <div className="flex items-center justify-between p-4 border-b border-white/10">
                    <span className="text-white font-bold text-lg">Menu</span>
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setMobileMenuOpen(false)}
                        className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white"
                    >
                        <X className="w-5 h-5" />
                    </motion.button>
                </div>

                {/* Menu Content */}
                <div className="flex-1 overflow-y-auto p-4">
                    <div className="flex flex-col gap-2">
                        {navLinks.map((link, index) => (
                            <motion.a
                                key={link.href}
                                href={link.href}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: mobileMenuOpen ? 1 : 0, x: mobileMenuOpen ? 0 : 20 }}
                                transition={{ delay: index * 0.1 }}
                                onClick={(e) => {
                                    e.preventDefault();
                                    scrollToSection(link.href.substring(1));
                                    setMobileMenuOpen(false);
                                }}
                                className="px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/5 transition-colors font-medium cursor-pointer"
                            >
                                {link.label}
                            </motion.a>
                        ))}
                    </div>
                </div>

                {/* Menu Footer */}
                <div className="p-4 border-t border-white/10">
                    <Button size="md" className="w-full" onClick={() => setMobileMenuOpen(false)}>
                        Kup Teraz
                    </Button>
                </div>
            </motion.div>
        </>
    );
}

function ScrollProgress() {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => {
            const scrollTop = window.scrollY;
            const docHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrollProgress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
            setProgress(scrollProgress);
        };

        updateProgress(); // Initial check
        window.addEventListener("scroll", updateProgress, { passive: true });
        return () => window.removeEventListener("scroll", updateProgress);
    }, []);

    return (
        <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/5 overflow-hidden">
            <motion.div
                className="h-full bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose relative"
                style={{
                    width: `${progress}%`,
                    boxShadow: "0 0 20px rgba(6, 182, 212, 0.6), 0 0 40px rgba(217, 70, 239, 0.4)"
                }}
                initial={{ width: "0%" }}
                transition={{ duration: 0.1, ease: "linear" }}
            >
                {/* Glow effect at the end */}
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white/50 to-transparent blur-sm" />
            </motion.div>
        </div>
    );
}
