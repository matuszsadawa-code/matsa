"use client";

import { useTransform, useScroll, MotionValue } from "framer-motion";
import { RefObject } from "react";

/**
 * Hook for parallax scrolling effect
 * @param speed - Parallax speed multiplier (negative = slower, positive = faster)
 * @param targetRef - Optional ref to track specific element instead of window scroll
 */
export function useParallax(
    speed: number = 0.5,
    targetRef?: RefObject<HTMLElement>
): MotionValue<number> {
    const { scrollY, scrollYProgress } = useScroll(
        targetRef ? { target: targetRef } : undefined
    );

    // Transform scroll position based on speed
    // speed 0.5 = element moves at half speed (slower, creates depth)
    // speed 1.5 = element moves faster
    const y = useTransform(scrollY, (value) => value * -speed);

    return y;
}

/**
 * Hook for scroll-based opacity fade
 */
export function useParallaxOpacity(
    targetRef?: RefObject<HTMLElement>
): MotionValue<number> {
    const { scrollYProgress } = useScroll(
        targetRef ? { target: targetRef } : undefined
    );

    return scrollYProgress;
}
