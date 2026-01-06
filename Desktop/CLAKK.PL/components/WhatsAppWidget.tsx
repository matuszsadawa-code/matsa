"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";

export default function WhatsAppWidget() {
    const phoneNumber = "48123456789"; // Przykładowy numer
    const message = "Cześć! Chcę zapytać o brelok CLAKK.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

    return (
        <motion.a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="fixed max-md:top-[140px] max-md:right-4 max-md:bottom-auto md:bottom-6 md:right-6 z-[9996] group"
        >
            {/* Pulsing effect */}
            <span className="absolute inset-0 rounded-full bg-green-500 opacity-20 animate-ping duration-[2s]" />

            <div className="relative w-14 h-14 sm:w-16 sm:h-16 bg-[#25D366] rounded-full flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_25px_rgba(37,211,102,0.6)] transition-shadow duration-300">
                <MessageCircle className="w-8 h-8 text-white fill-white" />

                {/* Notification Badge */}
                <span className="absolute top-0 right-0 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 items-center justify-center text-[10px] text-white font-bold">1</span>
                </span>
            </div>

            {/* Tooltip */}
            <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 px-4 py-2 bg-white rounded-xl shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none whitespace-nowrap">
                <p className="text-gray-800 text-sm font-bold">Napisz do nas!</p>
                <div className="absolute top-1/2 -right-2 -translate-y-1/2 border-8 border-transparent border-l-white" />
            </div>
        </motion.a>
    );
}
