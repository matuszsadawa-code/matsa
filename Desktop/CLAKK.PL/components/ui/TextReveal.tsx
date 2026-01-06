"use client";

import { motion, Variants } from "framer-motion";
import { ReactNode } from "react";

interface TextRevealProps {
    children: string;
    className?: string;
    delay?: number;
    duration?: number;
}

/**
 * Text reveal animation - splits text into words and animates them
 */
export default function TextReveal({
    children,
    className = "",
    delay = 0,
    duration = 0.5,
}: TextRevealProps) {
    const words = children.split(" ");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: (i = 1) => ({
            opacity: 1,
            transition: {
                staggerChildren: 0.08,
                delayChildren: delay,
            },
        }),
    };

    const child: Variants = {
        hidden: {
            opacity: 0,
            y: 20,
            rotateX: -90,
        },
        visible: {
            opacity: 1,
            y: 0,
            rotateX: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
                duration: duration,
            },
        },
    };

    return (
        <motion.span
            className={className}
            style={{ display: "inline-block" }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
        >
            {words.map((word, index) => (
                <motion.span
                    key={index}
                    style={{
                        display: "inline-block",
                        marginRight: "0.25em",
                        transformOrigin: "bottom",
                    }}
                    variants={child}
                >
                    {word}
                </motion.span>
            ))}
        </motion.span>
    );
}

/**
 * Character-by-character reveal (for shorter text)
 */
export function CharacterReveal({
    children,
    className = "",
    delay = 0,
}: {
    children: string;
    className?: string;
    delay?: number;
}) {
    const characters = children.split("");

    const container: Variants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.03,
                delayChildren: delay,
            },
        },
    };

    const child: Variants = {
        hidden: {
            opacity: 0,
            y: 10,
        },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 200,
            },
        },
    };

    return (
        <motion.span
            className={className}
            style={{ display: "inline-block" }}
            variants={container}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
        >
            {characters.map((char, index) => (
                <motion.span
                    key={index}
                    style={{ display: "inline-block" }}
                    variants={child}
                >
                    {char === " " ? "\u00A0" : char}
                </motion.span>
            ))}
        </motion.span>
    );
}
