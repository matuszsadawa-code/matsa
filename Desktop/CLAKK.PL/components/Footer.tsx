"use client";

import { motion } from "framer-motion";
import { Mail, Instagram, Facebook, Twitter, Heart } from "lucide-react";
import { PrimaryLogo } from "./Logo";

const footerLinks = {
    product: [
        { label: "O Produkcie", href: "#features" },
        { label: "Opinie", href: "#reviews" },
        { label: "FAQ", href: "#faq" },
        { label: "Cennik", href: "#pricing" },
    ],
    legal: [
        { label: "Regulamin", href: "#terms" },
        { label: "Polityka Prywatności", href: "#privacy" },
        { label: "Polityka Zwrotów", href: "#returns" },
    ],
    contact: [
        { label: "kontakt@clakk.pl", href: "mailto:kontakt@clakk.pl" },
    ],
};

const socialLinks = [
    { icon: Instagram, href: "#", label: "Instagram" },
    { icon: Facebook, href: "#", label: "Facebook" },
    { icon: Twitter, href: "#", label: "Twitter" },
];

export default function Footer() {
    return (
        <footer className="relative overflow-hidden">
            {/* Top gradient line - more vibrant */}
            <div className="h-px bg-gradient-to-r from-transparent via-cyan-500/50 to-transparent" />

            {/* Transparent background - let global bg show through */}
            <div className="relative container mx-auto px-4 md:px-6 max-w-7xl py-12">

                {/* Main Footer Content - Glass Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="bg-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-10"
                >
                    <div className="grid md:grid-cols-4 gap-10 mb-10">
                        {/* Brand */}
                        <div className="md:col-span-1">
                            <motion.a
                                href="#"
                                whileHover={{ scale: 1.02 }}
                                className="flex items-center mb-5"
                            >
                                <PrimaryLogo size={180} />
                            </motion.a>

                            <p className="text-white/50 text-sm leading-relaxed mb-5">
                                Premium mechaniczne fidgety z RGB LED. Stress relief na kliknięcie.
                            </p>

                            {/* Social links */}
                            <div className="flex gap-2">
                                {socialLinks.map((social) => {
                                    const Icon = social.icon;
                                    return (
                                        <motion.a
                                            key={social.label}
                                            href={social.href}
                                            whileHover={{ scale: 1.1, y: -2 }}
                                            whileTap={{ scale: 0.95 }}
                                            className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/50 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300"
                                            aria-label={social.label}
                                        >
                                            <Icon className="w-4 h-4" />
                                        </motion.a>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Links - Produkt */}
                        <div>
                            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                                Produkt
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.product.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-white/50 hover:text-cyan-400 transition-colors text-sm hover:translate-x-1 inline-block transform duration-200"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Links - Prawne */}
                        <div>
                            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                                Prawne
                            </h4>
                            <ul className="space-y-2.5">
                                {footerLinks.legal.map((link) => (
                                    <li key={link.label}>
                                        <a
                                            href={link.href}
                                            className="text-white/50 hover:text-purple-400 transition-colors text-sm hover:translate-x-1 inline-block transform duration-200"
                                        >
                                            {link.label}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Kontakt */}
                        <div>
                            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-pink-400" />
                                Kontakt
                            </h4>
                            <a
                                href="mailto:kontakt@clakk.pl"
                                className="flex items-center gap-2 text-white/50 hover:text-pink-400 transition-colors text-sm mb-5 group"
                            >
                                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center group-hover:border-pink-500/30 group-hover:bg-pink-500/10 transition-all">
                                    <Mail className="w-4 h-4" />
                                </div>
                                kontakt@clakk.pl
                            </a>

                            {/* Trust badges */}
                            <div className="flex flex-wrap gap-2 mt-4">
                                {["BLIK", "VISA", "InPost"].map((badge) => (
                                    <motion.span
                                        key={badge}
                                        whileHover={{ scale: 1.05 }}
                                        className="bg-white/5 border border-white/10 px-3 py-1.5 rounded-lg text-xs font-semibold text-white/60 hover:border-white/20 hover:text-white/80 transition-all cursor-default"
                                    >
                                        {badge}
                                    </motion.span>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Bottom bar */}
                    <div className="pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-white/40 text-sm">
                            © 2026 CLAKK.pl. Wszystkie prawa zastrzeżone.
                        </p>

                        <div className="flex items-center gap-2 text-white/40 text-sm">
                            <span>Made with</span>
                            <motion.span
                                animate={{ scale: [1, 1.2, 1] }}
                                transition={{ duration: 1, repeat: Infinity }}
                                className="text-pink-500"
                            >
                                <Heart className="w-4 h-4" fill="currentColor" />
                            </motion.span>
                            <span>w Polsce</span>
                        </div>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
}
