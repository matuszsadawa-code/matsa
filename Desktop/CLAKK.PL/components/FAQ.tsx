"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";

const faqs = [
    {
        question: "Czy CLAKK głośno klika?",
        answer: "CLAKK wydaje satysfakcjonujący, wyraźny dźwięk mechanicznego przełącznika (głośność: średnia). Jest idealny do domu lub biura (jeśli współpracownicy są wyrozumiali!), ale może być słyszalny w bardzo cichych miejscach jak biblioteka."
    },
    {
        question: "Ile trwa dostawa?",
        answer: "Wszystkie zamówienia wysyłamy z naszego magazynu w Polsce w ciągu 24h. Przesyłka zazwyczaj dociera do Ciebie w 1-2 dni robocze (InPost / Kurier)."
    },
    {
        question: "Jak działa promocja 2+1?",
        answer: "To proste! Dodaj do koszyka dowolne 3 sztuki CLAKK (mogą być różne kolory), a cena najtańszego z nich automatycznie zmieni się na 0 zł przy kasie."
    },
    {
        question: "Czy bateria w wersji LED jest wymienna?",
        answer: "Tak! CLAKK LED posiada wymienną baterię, którą łatwo zastąpisz nową. Standardowa bateria wystarcza na tysiące kliknięć."
    },
    {
        question: "Czy mogę zwrócić produkt?",
        answer: "Oczywiście. Masz 30 dni na zwrot bez podania przyczyny, o ile produkt nie nosi śladów użytkowania. Zwracamy 100% wpłaconych środków."
    }
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-20 px-4 relative bg-[#050816]">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <div className="text-center mb-12">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
                        Częste Pytania
                    </h2>
                    <p className="text-white/60">
                        Wszystko, co musisz wiedzieć przed zakupem
                    </p>
                </div>

                {/* FAQ Items */}
                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <FAQItem
                            key={index}
                            question={faq.question}
                            answer={faq.answer}
                            isOpen={openIndex === index}
                            onClick={() => setOpenIndex(openIndex === index ? null : index)}
                        />
                    ))}
                </div>
            </div>

            {/* Background Decor */}
            <div className="absolute top-1/2 left-0 w-64 h-64 bg-neon-blue/5 rounded-full blur-[100px] -translate-y-1/2 pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-64 h-64 bg-neon-purple/5 rounded-full blur-[100px] pointer-events-none" />
        </section>
    );
}

function FAQItem({ question, answer, isOpen, onClick }: { question: string; answer: string; isOpen: boolean; onClick: () => void }) {
    return (
        <motion.div
            initial={false}
            className={`rounded-2xl border transition-colors duration-300 overflow-hidden ${isOpen ? 'bg-white/10 border-neon-blue/30' : 'bg-white/5 border-white/5 hover:bg-white/10'
                }`}
        >
            <button
                onClick={onClick}
                className="w-full flex items-center justify-between p-5 text-left"
            >
                <span className={`font-medium text-lg ${isOpen ? 'text-white' : 'text-white/80'}`}>
                    {question}
                </span>
                <span className={`ml-4 p-1 rounded-full border transition-colors ${isOpen ? 'bg-neon-blue border-neon-blue text-white' : 'border-white/20 text-white/40'
                    }`}>
                    {isOpen ? <Minus size={16} /> : <Plus size={16} />}
                </span>
            </button>
            <AnimatePresence initial={false}>
                {isOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: "easeInOut" }}
                    >
                        <div className="px-5 pb-5 pt-0 text-white/60 leading-relaxed">
                            {answer}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}
