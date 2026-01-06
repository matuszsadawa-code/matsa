// TypeScript types for checkout flow

export interface DeliveryAddress {
    fullName: string;
    email: string;
    phone: string;
    street: string;
    postalCode: string;
    city: string;
    province: string;
}

export type ShippingMethodType = 'paczkomat';

export interface ShippingMethod {
    type: ShippingMethodType;
    name: string;
    price: number;
    estimatedDays: string;
    paczkomatId?: string; // Only for paczkomat type
    paczkomatName?: string; // Name/ID of selected paczkomat
    paczkomatAddress?: string; // Full address of selected paczkomat
}

export interface CheckoutStep {
    id: number;
    name: string;
    title: string;
}

export interface OrderSummary {
    items: Array<{
        id: string;
        name: string;
        color: string;
        quantity: number;
        price: number;
        hasLED: boolean;
    }>;
    subtotal: number;
    shipping: number;
    total: number;
}

export interface CheckoutSession {
    address: DeliveryAddress | null;
    shippingMethod: ShippingMethod | null;
    currentStep: number;
}

export const POLISH_PROVINCES = [
    'Dolnośląskie',
    'Kujawsko-pomorskie',
    'Lubelskie',
    'Lubuskie',
    'Łódzkie',
    'Małopolskie',
    'Mazowieckie',
    'Opolskie',
    'Podkarpackie',
    'Podlaskie',
    'Pomorskie',
    'Śląskie',
    'Świętokrzyskie',
    'Warmińsko-mazurskie',
    'Wielkopolskie',
    'Zachodniopomorskie',
] as const;

export type PolishProvince = typeof POLISH_PROVINCES[number];
