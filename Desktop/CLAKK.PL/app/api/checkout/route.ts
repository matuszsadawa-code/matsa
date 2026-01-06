import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';
import { productConfig } from '@/data/productData';

// Initialize Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    // Using latest API version - Stripe SDK auto-updates to latest compatible version
});

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { items, deliveryAddress, shippingMethod } = body;

        // Validate input
        if (!items || !Array.isArray(items) || items.length === 0) {
            return NextResponse.json(
                { error: 'Koszyk jest pusty' },
                { status: 400 }
            );
        }

        if (!deliveryAddress || !shippingMethod) {
            return NextResponse.json(
                { error: 'Brak wymaganych danych dostawy' },
                { status: 400 }
            );
        }

        // Calculate 2+1 Promotion (same logic as CartContext)
        // Expand all items by quantity to get individual products with their info
        const expandedItems = items.flatMap((item: any) =>
            Array(item.quantity).fill(null).map(() => ({
                modelName: item.modelName,
                colorName: item.colorName,
                hasLED: item.hasLED,
                image: item.image,
                price: item.price,
            }))
        );

        // Sort by price descending (most expensive first)
        const sortedItems = expandedItems.sort((a, b) => b.price - a.price);

        // Mark free items (every 3rd item is free)
        const itemsWithPromotion = sortedItems.map((item, index) => ({
            ...item,
            isFree: (index + 1) % 3 === 0, // Every 3rd item is free
        }));

        // Group back items by their properties to get quantities
        const groupedItems = itemsWithPromotion.reduce((acc: any[], item) => {
            const key = `${item.modelName}-${item.colorName}-${item.hasLED}-${item.isFree}`;
            const existing = acc.find(i =>
                i.modelName === item.modelName &&
                i.colorName === item.colorName &&
                i.hasLED === item.hasLED &&
                i.isFree === item.isFree
            );

            if (existing) {
                existing.quantity += 1;
            } else {
                acc.push({ ...item, quantity: 1 });
            }

            return acc;
        }, []);

        // Calculate discount total for metadata
        const discountAmount = itemsWithPromotion
            .filter(item => item.isFree)
            .reduce((sum, item) => sum + item.price, 0);

        // Create Stripe line items from grouped items
        const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = groupedItems.map((item: any) => ({
            price_data: {
                currency: 'pln',
                product_data: {
                    name: `${item.modelName} - ${item.colorName}${item.isFree ? ' 🎁 GRATIS (Promocja 2+1)' : ''}`,
                    description: item.hasLED ? 'Wersja z LED' : 'Wersja bez LED',
                    images: item.image ? [`${BASE_URL}${item.image}`] : [],
                },
                unit_amount: item.isFree ? 0 : Math.round(item.price * 100), // Free items = 0, others = full price
            },
            quantity: item.quantity,
        }));



        // Add shipping line item if cost > 0
        if (shippingMethod.price > 0) {
            lineItems.push({
                price_data: {
                    currency: 'pln',
                    product_data: {
                        name: shippingMethod.name,
                        description: `Dostawa: ${shippingMethod.estimatedDays}`,
                    },
                    unit_amount: Math.round(shippingMethod.price * 100),
                },
                quantity: 1,
            });
        }

        // Create Stripe Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card', 'blik', 'p24'],
            line_items: lineItems,
            mode: 'payment',
            success_url: `${BASE_URL}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${BASE_URL}/checkout/cancel`,
            customer_email: deliveryAddress.email,
            billing_address_collection: 'auto',
            shipping_address_collection: {
                allowed_countries: ['PL'],
            },
            phone_number_collection: {
                enabled: true,
            },
            metadata: {
                // Store order metadata for webhook processing
                customerName: deliveryAddress.fullName,
                customerEmail: deliveryAddress.email,
                customerPhone: deliveryAddress.phone,
                deliveryStreet: deliveryAddress.street,
                deliveryPostalCode: deliveryAddress.postalCode,
                deliveryCity: deliveryAddress.city,
                deliveryProvince: deliveryAddress.province,
                shippingMethod: shippingMethod.type,
                shippingMethodName: shippingMethod.name,
                paczkomatId: shippingMethod.paczkomatId || '',
            },
            locale: 'pl',
        });

        return NextResponse.json({ sessionUrl: session.url });
    } catch (error) {
        console.error('Checkout API Error:', error);
        return NextResponse.json(
            { error: 'Wystąpił błąd podczas tworzenia sesji płatności' },
            { status: 500 }
        );
    }
}
