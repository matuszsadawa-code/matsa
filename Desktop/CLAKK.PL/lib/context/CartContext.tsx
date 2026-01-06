"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { productConfig } from "@/data/productData";
import { event } from "@/lib/analytics";
import { trackServerEvent } from "@/app/actions/tracking";

export interface CartItem {
    id: string; // Unique ID (model + color)
    modelName: string;
    colorName: string;
    image: string;
    price: number;
    quantity: number;
    hasLED: boolean;
}

interface CartContextType {
    items: CartItem[];
    isOpen: boolean;
    isCheckoutOpen: boolean;
    toggleCart: () => void;
    openCheckout: () => void;
    closeCheckout: () => void;
    addItem: (item: Omit<CartItem, "quantity" | "id">) => void;
    removeItem: (id: string) => void;
    updateQuantity: (id: string, quantity: number) => void;
    clearCart: () => void;
    cartTotal: number;
    cartSubtotal: number;
    cartDiscount: number;
    cartCount: number;
    freeItemsCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
    const [items, setItems] = useState<CartItem[]>([]);
    const [isOpen, setIsOpen] = useState(false);
    const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
    const [isMounted, setIsMounted] = useState(false);

    // Load cart from local storage
    useEffect(() => {
        setIsMounted(true);
        const savedCart = localStorage.getItem("clakk-cart");
        if (savedCart) {
            try {
                setItems(JSON.parse(savedCart));
            } catch (e) {
                console.error("Failed to parse cart", e);
            }
        }
    }, []);

    // Save cart to local storage
    useEffect(() => {
        if (isMounted) {
            localStorage.setItem("clakk-cart", JSON.stringify(items));
        }
    }, [items, isMounted]);

    const toggleCart = () => setIsOpen((prev) => !prev);

    const openCheckout = () => {
        setIsOpen(false); // Close cart sidebar
        setIsCheckoutOpen(true);
    };

    const closeCheckout = () => {
        setIsCheckoutOpen(false);
    };

    const addItem = (item: Omit<CartItem, "quantity" | "id">) => {
        const id = `${item.hasLED ? "led" : "std"}-${item.colorName}-${item.image}`;

        setItems((prev) => {
            const existing = prev.find((i) => i.id === id);
            if (existing) {
                return prev.map((i) =>
                    i.id === id ? { ...i, quantity: i.quantity + 1 } : i
                );
            }
            return [...prev, { ...item, id, quantity: 1 }];
        });

        setIsOpen(true); // Open cart when item is added

        // Track AddToCart Event
        const eventId = crypto.randomUUID();

        // 1. Client-side
        event('AddToCart', {
            content_name: item.modelName + ' ' + item.colorName,
            content_type: 'product',
            value: item.price,
            currency: 'PLN',
            event_id: eventId
        });

        // 2. Server-side (CAPI)
        trackServerEvent({
            eventName: 'AddToCart',
            eventId: eventId,
            eventUrl: window.location.href,
            customData: {
                content_name: item.modelName + ' ' + item.colorName,
                content_type: 'product',
                value: item.price,
                currency: 'PLN',
            }
        });
    };

    const removeItem = (id: string) => {
        setItems((prev) => prev.filter((i) => i.id !== id));
    };

    const updateQuantity = (id: string, quantity: number) => {
        if (quantity < 1) {
            removeItem(id);
            return;
        }
        setItems((prev) =>
            prev.map((i) => (i.id === id ? { ...i, quantity } : i))
        );
    };

    const clearCart = () => setItems([]);

    // Calculate 2+1 Promotion
    // For every 3 items, the cheapest one is free
    const calculatePromotion = () => {
        // Expand all items by quantity to get individual products
        const expandedItems = items.flatMap(item =>
            Array(item.quantity).fill(item.price)
        );

        // Sort by price descending (most expensive first)
        const sortedPrices = expandedItems.sort((a, b) => b - a);

        // Calculate subtotal (before discount)
        const subtotal = sortedPrices.reduce((sum, price) => sum + price, 0);

        // Calculate discount (every 3rd item is free)
        let discount = 0;
        let freeCount = 0;
        for (let i = 2; i < sortedPrices.length; i += 3) {
            discount += sortedPrices[i]; // Every 3rd item (index 2, 5, 8, etc.)
            freeCount++;
        }

        const total = subtotal - discount;

        return { subtotal, discount, total, freeCount };
    };

    const { subtotal, discount, total, freeCount } = calculatePromotion();

    const cartSubtotal = subtotal;
    const cartDiscount = discount;
    const cartTotal = total;
    const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);
    const freeItemsCount = freeCount;

    return (
        <CartContext.Provider
            value={{
                items,
                isOpen,
                isCheckoutOpen,
                toggleCart,
                openCheckout,
                closeCheckout,
                addItem,
                removeItem,
                updateQuantity,
                clearCart,
                cartTotal,
                cartSubtotal,
                cartDiscount,
                cartCount,
                freeItemsCount,
            }}
        >
            {children}
        </CartContext.Provider>
    );
}

export function useCart() {
    const context = useContext(CartContext);
    if (context === undefined) {
        throw new Error("useCart must be used within a CartProvider");
    }
    return context;
}
