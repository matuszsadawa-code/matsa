"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, ChevronDown, ChevronUp } from "lucide-react";

// FAQ Data
const faqData = [
    {
        id: 1,
        question: "Jak działa mechanizm Blue Switch?",
        answer: "Mechanizm Blue Switch zapewnia satysfakcjonujący dźwięk 'klik' i uczucie haptyczne przy każdym naciśnięciu. To idealne rozwiązanie dla osób potrzebujących taktylnej odpowiedzi."
    },
    {
        id: 2,
        question: "Czy LED jest wymienny?",
        answer: "LED w naszych produktach jest zintegrowany i nie wymaga wymiany. Baterie wystarczają na ponad 6 miesięcy intensywnego użytkowania."
    },
    {
        id: 3,
        question: "Jak długo trwa dostawa?",
        answer: "Standardowa dostawa InPost to 1-2 dni robocze. Wysyłamy tego samego dnia przy zamówieniach do 14:00."
    },
    {
        id: 4,
        question: "Czy mogę zwrócić produkt?",
        answer: "Tak! Masz 30 dni na zwrot bez podania przyczyny. Pełny zwrot kosztów, jeśli produkt nie spełnił Twoich oczekiwań."
    },
    {
        id: 5,
        question: "Czy CLAKK pomaga w koncentracji?",
        answer: "Tak! Mechaniczne klikanie pomaga w redukcji stresu i poprawia koncentrację poprzez kanalizowanie niespokojnej energii. Idealne podczas pracy lub nauki."
    },
    {
        id: 6,
        question: "Jaka jest gwarancja?",
        answer: "Oferujemy 12 miesięcy gwarancji na wszystkie produkty CLAKK. Wymieniamy lub zwracamy pieniądze w przypadku wad fabrycznych."
    }
];

function FAQItem({ question, answer, isOpen, onToggle }: {
    question: string;
    answer: string;
    isOpen: boolean;
    onToggle: () => void;
}) {
    return (
        <div className="border-b border-white/10 last:border-0">
            <button
                onClick={onToggle}
                className="w-full py-3 px-4 flex items-start justify-between gap-3 text-left hover:bg-white/5 transition-colors rounded-lg"
            >
                <span className="text-white text-sm font-medium flex-1">{question}</span>
                <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex-shrink-0 mt-0.5"
                >
                    <ChevronDown className="w-4 h-4 text-neon-blue" />
                </motion.div>
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                    >
                        <p className="px-4 pb-3 text-white/70 text-sm leading-relaxed">
                            {answer}
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function LiveChatWidget() {
    const [isOpen, setIsOpen] = useState(false);
    const [mounted, setMounted] = useState(false);
    const [openFaqId, setOpenFaqId] = useState<number | null>(null);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const widgetContent = (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-4">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ type: "spring", damping: 25, stiffness: 300 }}
                        className="w-[360px] sm:w-[400px] max-h-[600px] flex flex-col"
                    >
                        <div className="relative group">
                            {/* Main Chat Panel */}
                            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/20 shadow-2xl flex flex-col">
                                {/* Header */}
                                <div className="relative px-5 py-4 border-b border-white/10">
                                    <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/20 via-neon-purple/10 to-transparent opacity-50" />
                                    <div className="relative flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center">
                                                <MessageCircle className="w-5 h-5 text-white" />
                                            </div>
                                            <div>
                                                <h3 className="text-white font-bold text-base">Live Chat</h3>
                                                <div className="flex items-center gap-1.5">
                                                    <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                                                    <span className="text-white/60 text-xs">Online - FAQ</span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                                        >
                                            <X className="w-4 h-4 text-white/60" />
                                        </button>
                                    </div>
                                </div>

                                {/* FAQ Content - Scrollable */}
                                <div className="relative overflow-y-auto max-h-[450px] custom-scrollbar">
                                    <div className="p-4 space-y-1">
                                        <p className="text-white/50 text-xs uppercase tracking-wider font-semibold mb-3 px-2">
                                            Najczęściej zadawane pytania
                                        </p>
                                        {faqData.map((faq) => (
                                            <FAQItem
                                                key={faq.id}
                                                question={faq.question}
                                                answer={faq.answer}
                                                isOpen={openFaqId === faq.id}
                                                onToggle={() => setOpenFaqId(openFaqId === faq.id ? null : faq.id)}
                                            />
                                        ))}
                                    </div>
                                </div>

                                {/* Footer */}
                                <div className="relative px-5 py-3 border-t border-white/10">
                                    <p className="text-white/40 text-xs text-center">
                                        Nie znalazłeś odpowiedzi?{" "}
                                        <a href="mailto:kontakt@clakk.pl" className="text-neon-blue hover:text-neon-purple transition-colors">
                                            Napisz do nas
                                        </a>
                                    </p>
                                </div>

                                {/* Bottom accent line */}
                                <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose" />
                            </div>

                            {/* Glow behind panel */}
                            <div className="absolute -inset-1 bg-gradient-to-r from-neon-blue/30 via-neon-purple/30 to-neon-rose/30 rounded-2xl blur-xl opacity-60 -z-10" />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat Button */}
            <motion.button
                onClick={() => setIsOpen(!isOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
            >
                <div className="relative w-14 h-14 rounded-full bg-gradient-to-br from-neon-blue to-neon-purple flex items-center justify-center shadow-lg cursor-pointer">
                    <AnimatePresence mode="wait">
                        {isOpen ? (
                            <motion.div
                                key="close"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <ChevronDown className="w-6 h-6 text-white" />
                            </motion.div>
                        ) : (
                            <motion.div
                                key="open"
                                initial={{ rotate: -90, opacity: 0 }}
                                animate={{ rotate: 0, opacity: 1 }}
                                exit={{ rotate: 90, opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <MessageCircle className="w-6 h-6 text-white" />
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
                {/* Glow effect */}
                <div className="absolute -inset-2 bg-gradient-to-r from-neon-blue/40 via-neon-purple/40 to-neon-rose/40 rounded-full blur-lg opacity-70 group-hover:opacity-100 transition-opacity -z-10" />

                {/* Notification badge when closed */}
                {!isOpen && (
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-neon-rose rounded-full flex items-center justify-center text-white text-xs font-bold"
                    >
                        ?
                    </motion.div>
                )}
            </motion.button>
        </div>
    );

    return createPortal(widgetContent, document.body);
}
