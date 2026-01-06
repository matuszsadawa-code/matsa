import { ShippingMethod, ShippingMethodType } from '../types/checkout';

// Shipping configuration
const SHIPPING_CONFIG = {
    freeShippingThreshold: 0, // Free shipping for all orders (as per current cart)
    paczkomat: {
        name: 'Paczkomat InPost',
        basePrice: 0, // Free
        estimatedDays: '1-2 dni robocze',
    },
};

/**
 * Get all available shipping methods
 */
export function getShippingMethods(): ShippingMethod[] {
    return [
        {
            type: 'paczkomat',
            name: SHIPPING_CONFIG.paczkomat.name,
            price: SHIPPING_CONFIG.paczkomat.basePrice,
            estimatedDays: SHIPPING_CONFIG.paczkomat.estimatedDays,
        },
    ];
}

/**
 * Calculate shipping cost based on method and cart total
 */
export function calculateShipping(
    method: ShippingMethodType,
    cartTotal: number
): number {
    // Currently free shipping for all
    if (cartTotal >= SHIPPING_CONFIG.freeShippingThreshold) {
        return 0;
    }

    // Future: different pricing based on method
    switch (method) {
        case 'paczkomat':
            return SHIPPING_CONFIG.paczkomat.basePrice;
        default:
            return 0;
    }
}

/**
 * Get estimated delivery time for a shipping method
 */
export function getEstimatedDelivery(method: ShippingMethodType): string {
    switch (method) {
        case 'paczkomat':
            return SHIPPING_CONFIG.paczkomat.estimatedDays;
        default:
            return '1-2 dni robocze';
    }
}

/**
 * Format shipping price for display
 */
export function formatShippingPrice(price: number): string {
    if (price === 0) {
        return 'Darmowa dostawa';
    }
    return `${price.toFixed(2)} zł`;
}
