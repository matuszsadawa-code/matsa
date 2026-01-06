import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import PromoBanner from "@/components/PromoBanner";
import Providers from "@/components/Providers";
import PixelEvents from "@/components/analytics/PixelEvents";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
    metadataBase: new URL("https://clakk.pl"),
    title: "CLAKK - Brelok Antystres & Focus",
    description: "Twój odstresowujący gadżet. Relaksujący dźwięk ASMR, świecące diody RGB LED i Blue Switches.",
    keywords: "clakk, fidget, mechaniczny brelok, ASMR, blue switches, LED, stress relief, gadżet",
    openGraph: {
        title: "CLAKK - Brelok Antystres & Focus",
        description: "Twój odstresowujący gadżet. Satysfakcja w Twojej kieszeni.",
        type: "website",
    },
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    themeColor: "#000000",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="pl">
            <body className={inter.className}>
                <Providers>
                    <PixelEvents />
                    <PromoBanner />
                    {children}
                </Providers>
            </body>
        </html>
    );
}
