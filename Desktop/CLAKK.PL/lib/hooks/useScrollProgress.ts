"use client";

import { useState, useEffect } from "react";

/**
 * Hook for tracking scroll progress
 * Returns a value between 0 and 1 representing scroll position
 */
export function useScrollProgress() {
    const [scrollProgress, setScrollProgress] = useState(0);

    useEffect(() => {
        const updateScrollProgress = () => {
            const scrollPx = window.scrollY;
            const winHeightPx =
                document.documentElement.scrollHeight -
                document.documentElement.clientHeight;
            const scrolled = scrollPx / winHeightPx;

            setScrollProgress(scrolled);
        };

        // Initial check
        updateScrollProgress();

        // Update on scroll with throttling for performance
        let ticking = false;
        const handleScroll = () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    updateScrollProgress();
                    ticking = false;
                });
                ticking = true;
            }
        };

        window.addEventListener("scroll", handleScroll, { passive: true });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    return scrollProgress;
}
