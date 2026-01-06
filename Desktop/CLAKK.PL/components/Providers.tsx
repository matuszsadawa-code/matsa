"use client";

import { CartProvider, useCart } from "@/lib/context/CartContext";
import CartSidebar from "./CartSidebar";
import CheckoutFlow from "./checkout/CheckoutFlow";

function CartComponents() {
    const { isCheckoutOpen, closeCheckout } = useCart();

    return (
        <>
            <CartSidebar />
            <CheckoutFlow isOpen={isCheckoutOpen} onClose={closeCheckout} />
        </>
    );
}

export default function Providers({ children }: { children: React.ReactNode }) {
    return (
        <CartProvider>
            {children}
            <CartComponents />
        </CartProvider>
    );
}
