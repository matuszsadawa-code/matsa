"use client";

import { motion, useInView } from "framer-motion";
import { Star, Check, Heart } from "lucide-react";
import { useState, useRef } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface Review {
    id: string;
    name: string;
    role: string;
    image: string;
    date: string;
    rating: number;
    category: "ADHD & Focus" | "Prezent idealny" | "Jakość premium" | "Efekt antystress";
    text: string;
    verified: boolean;
    helpfulCount: number;
    highlight: string;
    longTermBadge?: string;
}

const reviews: Review[] = [
    {
        id: "1",
        name: "Michał K.",
        role: "Programista Senior",
        image: "/images/opinie/A5dd228898b34453fb4849c2ebd718cccc.jpg_960x960q75.jpg_.png",
        date: "2 dni temu",
        rating: 5,
        category: "ADHD & Focus",
        text: "Jako osoba z ADHD w pracy potrzebuję czegoś do zajęcia rąk. Clakk to absolutny gamechanger. Klikanie jest satysfakcjonujące, ale nie irytuje kolegów w biurze (no, może trochę). Najlepsza inwestycja w produktywność tego roku.",
        verified: true,
        helpfulCount: 124,
        highlight: "najlepsza inwestycja",
        longTermBadge: "Kupił 3 sztuki"
    },
    {
        id: "2",
        name: "Anna P.",
        role: "Studentka Medycyny",
        image: "/images/opinie/S669afa11dc224a8192e40e130dad0dceX.jpg_960x960q75.jpg_.png",
        date: "tydzień temu",
        rating: 5,
        category: "Efekt antystress",
        text: "Stres przed egzaminami mnie zjadał. Ten brelok to małe cudo. Noszę go przy kluczach od akademika i 'klikam' w drodze na uczelnię. Dźwięk jest niesamowicie kojący, taki 'crispy'.",
        verified: true,
        helpfulCount: 89,
        highlight: "niesamowicie kojący"
    },
    {
        id: "3",
        name: "Krzysztof Z.",
        role: "Kolekcjoner Gadżetów",
        image: "/images/opinie/A3e7f29cd0733445f9392393728adcd03P.jpg_960x960q75.jpg_.png",
        date: "3 tygodnie temu",
        rating: 5,
        category: "Jakość premium",
        text: "Mam sporo fidget toyów, ale CLAKK to inna liga. Mechaniczny switch chodzi idealnie, podświetlenie RGB w nocy robi robotę. Czuć, że to nie jest tani plastik z chińczyka. Warty każdej złotówki.",
        verified: true,
        helpfulCount: 215,
        highlight: "Warty każdej złotówki",
        longTermBadge: "Klient od 6 m-cy"
    },
    {
        id: "4",
        name: "Julia W.",
        role: "Mama 12-latka",
        image: "/images/opinie/A701c47dae43b49b6bf7b3747b6fbb5fbu.jpg_960x960q75.jpg_.png",
        date: "Wczoraj",
        rating: 5,
        category: "Prezent idealny",
        text: "Kupiłam dla syna, który nie mógł usiedzieć w miejscu przy lekcjach. Teraz klika sobie jedną ręką, a drugą pisze. Nauczyciele na początku pytali co to, a teraz sami chcą kupić! Świetny na prezent.",
        verified: true,
        helpfulCount: 73,
        highlight: "Świetny na prezent"
    },
    {
        id: "5",
        name: "Bartek N.",
        role: "Grafik 3D",
        image: "/images/opinie/Aebab94f08bca4558b4fbd5ec11c9280fF.jpg_960x960q75.jpg_.png",
        date: "miesiąc temu",
        rating: 5,
        category: "ADHD & Focus",
        text: "Szukałem czegoś, co pomoże mi się skupić podczas renderowania długich scen. CLAKK ratuje mnie w pracy. To rytmiczne klikanie wprowadza mnie w stan flow. Polecam każdemu kreatywnemu.",
        verified: true,
        helpfulCount: 56,
        highlight: "ratuje mnie w pracy"
    },
    {
        id: "6",
        name: "Magda R.",
        role: "HR Manager",
        image: "/images/opinie/Ae2bf9c3f31824372b929ad0c2b9e12f7D.jpg_960x960q75.jpg_.png",
        date: "2 miesiące temu",
        rating: 4,
        category: "Efekt antystress",
        text: "Kupiłam testowo dla zespołu. Okazało się, że wszyscy chcą! Teraz na spotkaniach słychać ciche klikanie, ale atmosfera jest o wiele luźniejsza. Pomaga rozładować napięcie podczas calli.",
        verified: true,
        helpfulCount: 42,
        highlight: "rozładować napięcie",
        longTermBadge: "Zamówienie firmowe"
    },
    {
        id: "7",
        name: "Piotr S.",
        role: "Kierowca Zawodowy",
        image: "/images/opinie/A223752513c4749bcb372783c33586f16A.jpg_960x960q75.jpg_.png",
        date: "5 dni temu",
        rating: 5,
        category: "Jakość premium",
        text: "Solidna rzecz. Metalowe kółko trzyma mocno, plastik wytrzymały - spadł mi już kilka razy na beton i nic. Światełko przydaje się, jak szukam czegoś w kabinie po ciemku.",
        verified: true,
        helpfulCount: 31,
        highlight: "Solidna rzecz"
    },
    {
        id: "8",
        name: "Ewa D.",
        role: "Nauczycielka",
        image: "/images/opinie/A06a2e2542aa04f388ce5b025ab6f0574T.jpg_960x960q75.jpg_.png",
        date: "3 dni temu",
        rating: 5,
        category: "Prezent idealny",
        text: "Dostałam od klasy na koniec roku. Byłam sceptyczna, ale to jest po prostu przyjemne! Taki mały gadżet, a daje tyle frajdy. Teraz sama kupuję dla siostrzeńca na urodziny.",
        verified: true,
        helpfulCount: 67,
        highlight: "po prostu przyjemne"
    },
    {
        id: "9",
        name: "Wojtek M.",
        role: "Streamer",
        image: "/images/opinie/A0b026464d5814020923173d15c14c0bcW.jpg_960x960q75.jpg_.png",
        date: "2 tygodnie temu",
        rating: 5,
        category: "Jakość premium",
        text: "Wygląda kozacko na streamie, pasuje do mojego setupu RGB. Widzowie ciągle pytają co to jest. Jakość wykonania 10/10, switch jest wymienny co jest ogromnym plusem.",
        verified: true,
        helpfulCount: 156,
        highlight: "Jakość wykonania 10/10"
    }
];

const categoryColors = {
    "ADHD & Focus": "from-blue-400 to-cyan-500",
    "Prezent idealny": "from-purple-400 to-pink-500",
    "Jakość premium": "from-amber-400 to-yellow-500",
    "Efekt antystress": "from-emerald-400 to-green-500"
};

const categories = ["Wszystkie", "ADHD & Focus", "Prezent idealny", "Jakość premium", "Efekt antystress"] as const;

function ReviewCard({ review, index }: { review: Review; index: number }) {
    const cardRef = useRef(null);
    const isInView = useInView(cardRef, { once: true, margin: "-100px" });

    return (
        <motion.div
            ref={cardRef}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative h-full"
        >
            {/* Glow effect on hover */}
            <div className={cn(
                "absolute -inset-[1px] rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-lg bg-gradient-to-r",
                categoryColors[review.category]
            )} />

            {/* Card */}
            <div className="relative h-full rounded-3xl bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-2xl border border-white/10 overflow-hidden p-6 flex flex-col">
                {/* Category badge */}
                <div className={cn(
                    "absolute top-4 right-4 px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r",
                    categoryColors[review.category]
                )}>
                    {review.category}
                </div>

                {/* Header: Photo + Name + Rating */}
                <div className="flex items-start gap-4 mb-4">
                    {/* Profile Image */}
                    <div className="relative">
                        <div className={cn(
                            "absolute -inset-1 rounded-2xl blur-md bg-gradient-to-r opacity-60",
                            categoryColors[review.category]
                        )} />
                        <div className="relative w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/20">
                            <Image
                                src={review.image}
                                alt={review.name}
                                fill
                                className="object-cover"
                            />
                        </div>
                    </div>

                    {/* Name, Role, Date */}
                    <div className="flex-1 min-w-0">
                        <h4 className="text-white font-bold text-lg truncate">{review.name}</h4>
                        <p className="text-white/60 text-sm">{review.role}</p>
                        <p className="text-white/40 text-xs mt-1">{review.date}</p>
                    </div>

                    {/* Stars */}
                    <div className="flex gap-0.5">
                        {[...Array(5)].map((_, i) => (
                            <Star
                                key={i}
                                className={cn(
                                    "w-4 h-4",
                                    i < review.rating
                                        ? "text-[#FFD700] fill-[#FFD700]"
                                        : "text-white/20"
                                )}
                            />
                        ))}
                    </div>
                </div>

                {/* Review Text */}
                <p className="text-white/80 text-sm leading-relaxed mb-4 flex-1">
                    {review.text.split(review.highlight).map((part, i, arr) => (
                        i < arr.length - 1 ? (
                            <span key={i}>
                                {part}
                                <span className={cn(
                                    "font-bold bg-gradient-to-r bg-clip-text text-transparent",
                                    categoryColors[review.category]
                                )}>
                                    {review.highlight}
                                </span>
                            </span>
                        ) : part
                    ))}
                </p>

                {/* Footer: Verified + Helpful + Badge */}
                <div className="flex items-center justify-between gap-4 pt-4 border-t border-white/5">
                    <div className="flex items-center gap-4">
                        {review.verified && (
                            <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                                <Check className="w-3.5 h-3.5" />
                                Zweryfikowane
                            </div>
                        )}
                        <div className="flex items-center gap-1.5 text-white/50 text-xs">
                            <Heart className="w-3.5 h-3.5" />
                            {review.helpfulCount}
                        </div>
                    </div>
                    {review.longTermBadge && (
                        <div className="text-xs text-white/60 bg-white/5 px-3 py-1 rounded-full">
                            {review.longTermBadge}
                        </div>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function Reviews() {
    const [activeCategory, setActiveCategory] = useState<typeof categories[number]>("Wszystkie");
    const [showAll, setShowAll] = useState(false);

    const filteredReviews = reviews.filter(review =>
        activeCategory === "Wszystkie" || review.category === activeCategory
    );

    const displayedReviews = showAll ? filteredReviews : filteredReviews.slice(0, 6);

    return (
        <section id="reviews" className="relative py-20 px-4 overflow-hidden">
            <div className="relative max-w-7xl mx-auto">
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-12"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-black mb-4">
                        <span className="bg-gradient-to-r from-neon-blue via-neon-purple to-neon-rose bg-clip-text text-transparent">
                            Co mówią klienci?
                        </span>
                    </h2>
                    <p className="text-white/60 text-lg md:text-xl max-w-2xl mx-auto">
                        Ponad <strong className="text-white">3,000+ zadowolonych klientów</strong> zaufało CLAKK
                    </p>

                    {/* Category Filter Tabs */}
                    <div className="flex flex-wrap justify-center gap-3 mt-8">
                        {categories.map((category) => (
                            <motion.button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className={cn(
                                    "px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300",
                                    activeCategory === category
                                        ? "bg-white text-[#0A0E27] shadow-lg shadow-white/20"
                                        : "bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10"
                                )}
                            >
                                {category}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Reviews Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                    {displayedReviews.map((review, index) => (
                        <ReviewCard key={review.id} review={review} index={index} />
                    ))}
                </div>

                {/* Show More Button */}
                {filteredReviews.length > 6 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center"
                    >
                        <motion.button
                            onClick={() => setShowAll(!showAll)}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="px-8 py-4 rounded-full bg-gradient-to-r from-neon-blue to-neon-purple text-white font-bold shadow-lg shadow-neon-blue/30 hover:shadow-neon-blue/50 transition-all"
                        >
                            {showAll ? "Pokaż mniej" : `Pokaż więcej (${filteredReviews.length - 6})`}
                        </motion.button>
                    </motion.div>
                )}
            </div>
        </section>
    );
}
