'use server';

import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    // using default version
});

export async function getSessionDetails(sessionId: string) {
    try {
        if (!sessionId.startsWith('cs_')) {
            return null;
        }

        const session = await stripe.checkout.sessions.retrieve(sessionId, {
            expand: ['line_items'],
        });

        return {
            amount_total: session.amount_total ? session.amount_total / 100 : 0,
            currency: session.currency?.toUpperCase() || 'PLN',
            payment_status: session.payment_status,
            customer_email: session.customer_details?.email,
            line_items: session.line_items?.data || [],
        };
    } catch (error) {
        console.error('Error fetching session:', error);
        return null;
    }
}
