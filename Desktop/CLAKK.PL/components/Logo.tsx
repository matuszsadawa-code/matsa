import React from 'react';
import Image from 'next/image';

interface LogoProps {
    size?: number;
    className?: string;
    withTagline?: boolean;
}

export const PrimaryLogo: React.FC<LogoProps> = ({ size = 320, className, withTagline = true }) => {
    return (
        <Image
            src="/images/logo.png"
            alt="CLAKK - Relaks | Spokój | Focus"
            width={size}
            height={Math.floor(size * 0.4)} // Aspect ratio approximation
            className={className}
            style={{ maxWidth: '100%', height: 'auto' }}
        />
    );
};

export const IconOnly: React.FC<LogoProps> = ({ size = 128, className }) => (
    <svg width={size} height={size} viewBox="0 0 128 128" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
            <linearGradient id="iGradIcon" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="50%" stopColor="#00B8FF" />
                <stop offset="100%" stopColor="#B066FF" />
            </linearGradient>
            <filter id="iGlowIcon">
                <feGaussianBlur stdDeviation="2" result="blur" />
                <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
            </filter>
        </defs>
        <circle cx="64" cy="64" r="60" fill="url(#iGradIcon)" opacity="0.1" />
        <circle cx="64" cy="64" r="56" fill="none" stroke="url(#iGradIcon)" strokeWidth="4" opacity="0.9" />
        <rect x="30" y="30" width="68" height="68" rx="14" fill="none" stroke="url(#iGradIcon)" strokeWidth="2.5" opacity="0.35" />
        <path d="M 74 32 L 58 60 L 70 60 L 50 96 L 66 60 L 54 60 Z" fill="url(#iGradIcon)" filter="url(#iGlowIcon)" />
        <circle cx="42" cy="46" r="2.5" fill="#00E5FF" opacity="0.8" /><circle cx="86" cy="46" r="2.5" fill="#B066FF" opacity="0.8" />
        <circle cx="42" cy="82" r="2.5" fill="#FF1F8E" opacity="0.8" /><circle cx="86" cy="82" r="2.5" fill="#00E5FF" opacity="0.8" />
    </svg>
);

export const HorizontalLogo: React.FC<LogoProps> = ({ size = 280, className }) => (
    <svg width={size} height={size * 0.3} viewBox="0 0 500 150" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
        <defs>
            <linearGradient id="hGradNav" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00E5FF" />
                <stop offset="100%" stopColor="#B066FF" />
            </linearGradient>
        </defs>
        <g transform="translate(10, 25)">
            <circle cx="50" cy="50" r="48" fill="url(#hGradNav)" opacity="0.08" />
            <circle cx="50" cy="50" r="44" fill="none" stroke="url(#hGradNav)" strokeWidth="3" opacity="0.9" />
            <path d="M 60 25 L 48 45 L 56 45 L 38 70 L 50 45 L 42 45 Z" fill="url(#hGradNav)" />
        </g>
        <g transform="translate(120, 50)">
            <text x="0" y="35" fontFamily="'Inter', sans-serif" fontSize="48" fontWeight="900" fill="url(#hGradNav)" letterSpacing="-2">CLAKK</text>
            <g transform="translate(165, 5)">
                <rect width="45" height="30" rx="8" fill="url(#hGradNav)" opacity="0.15" />
                <text x="4" y="22" fontFamily="'Inter', sans-serif" fontSize="22" fontWeight="700" fill="#00E5FF">.pl</text>
            </g>
        </g>
    </svg>
);
