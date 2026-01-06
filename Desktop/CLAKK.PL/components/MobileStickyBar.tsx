"use client";

import { motion } from "framer-motion";
import Button from "./ui/Button";

export default function MobileStickyBar() {
    return (
        <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-50 p-4 glass border-t border-white/10"
        >
            <Button size="lg" className="w-full">
                Kup Teraz -50% 🔥
            </Button>
        </motion.div>
    );
}
