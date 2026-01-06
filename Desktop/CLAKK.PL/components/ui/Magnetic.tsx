"use client";

import React, { useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface MagneticProps {
    children: React.ReactElement;
    strength?: number;
}

export default function Magnetic({ children, strength = 0.5 }: MagneticProps) {
    const ref = useRef<HTMLDivElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY } = e;
        const boundingRect = ref.current?.getBoundingClientRect();

        if (boundingRect) {
            const { left, top, width, height } = boundingRect;
            const centerX = left + width / 2;
            const centerY = top + height / 2;
            const moveX = (clientX - centerX) * strength;
            const moveY = (clientY - centerY) * strength;
            setPosition({ x: moveX, y: moveY });
        }
    }, [strength]);

    const handleMouseLeave = useCallback(() => {
        setPosition({ x: 0, y: 0 });
    }, []);

    const { x, y } = position;

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            animate={{ x, y }}
            transition={{ type: "spring", stiffness: 80, damping: 20, mass: 0.2 }}
            className="inline-block"
        >
            {children}
        </motion.div>
    );
}
