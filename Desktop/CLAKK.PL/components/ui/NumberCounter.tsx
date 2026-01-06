"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

interface NumberCounterProps {
    value: number;
    duration?: number;
    suffix?: string;
    prefix?: string;
    decimals?: number;
    className?: string;
    separator?: string; // e.g., "," for thousands separator
}

/**
 * Animated number counter component
 * Counts from 0 to target value when element enters viewport
 */
export default function NumberCounter({
    value,
    duration = 2000,
    suffix = "",
    prefix = "",
    decimals = 0,
    className = "",
    separator = "",
}: NumberCounterProps) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    useEffect(() => {
        if (!isInView) return;

        let startTime: number | null = null;
        let animationFrame: number;

        const animate = (timestamp: number) => {
            if (!startTime) startTime = timestamp;
            const progress = Math.min((timestamp - startTime) / duration, 1);

            // Easing function (ease-out cubic)
            const easeOutCubic = 1 - Math.pow(1 - progress, 3);
            const currentCount = easeOutCubic * value;

            setCount(currentCount);

            if (progress < 1) {
                animationFrame = requestAnimationFrame(animate);
            } else {
                setCount(value);
            }
        };

        animationFrame = requestAnimationFrame(animate);

        return () => {
            if (animationFrame) {
                cancelAnimationFrame(animationFrame);
            }
        };
    }, [isInView, value, duration]);

    const formatNumber = (num: number): string => {
        const fixed = num.toFixed(decimals);

        if (!separator) return fixed;

        // Add thousand separators
        const parts = fixed.split(".");
        parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, separator);

        return parts.join(".");
    };

    return (
        <span ref={ref} className={className}>
            {prefix}
            {formatNumber(count)}
            {suffix}
        </span>
    );
}
