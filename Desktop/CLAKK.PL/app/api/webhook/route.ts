import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    // Using latest API version - Stripe SDK auto-updates to latest compatible version
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!;

export async function POST(request: NextRequest) {
    try {
        const body = await request.text();
        const signature = request.headers.get('stripe-signature');

        if (!signature) {
            return NextResponse.json(
                { error: 'No signature found' },
                { status: 400 }
            );
        }

        // Verify webhook signature
        let event: Stripe.Event;
        try {
            event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
        } catch (err) {
            console.error('Webhook signature verification failed:', err);
            return NextResponse.json(
                { error: 'Invalid signature' },
                { status: 400 }
            );
        }

        // Handle the event
        switch (event.type) {
            case 'checkout.session.completed': {
                const session = event.data.object as Stripe.Checkout.Session;

                // Extract order data from metadata
                const orderData = {
                    sessionId: session.id,
                    customerName: session.metadata?.customerName,
                    customerEmail: session.metadata?.customerEmail || session.customer_email,
                    customerPhone: session.metadata?.customerPhone,
                    deliveryAddress: {
                        street: session.metadata?.deliveryStreet,
                        postalCode: session.metadata?.deliveryPostalCode,
                        city: session.metadata?.deliveryCity,
                        province: session.metadata?.deliveryProvince,
                    },
                    shippingMethod: session.metadata?.shippingMethod,
                    shippingMethodName: session.metadata?.shippingMethodName,
                    paczkomatId: session.metadata?.paczkomatId,
                    amountTotal: session.amount_total ? session.amount_total / 100 : 0,
                    currency: session.currency,
                    paymentStatus: session.payment_status,
                    createdAt: new Date(session.created * 1000),
                };

                console.log('Order completed:', orderData);

                // TODO: Store order in database
                // await db.orders.create(orderData);

                // TODO: Send confirmation email
                // await sendOrderConfirmationEmail(orderData);

                // TODO: Update stock levels
                // await updateInventory(session.line_items);

                // TODO: Send notification to admin
                // await notifyAdmin(orderData);

                break;
            }

            case 'checkout.session.async_payment_succeeded': {
                const session = event.data.object as Stripe.Checkout.Session;
                console.log('Async payment succeeded for session:', session.id);

                // Handle delayed payment success (e.g., bank transfers)
                // TODO: Update order status
                break;
            }

            case 'checkout.session.async_payment_failed': {
                const session = event.data.object as Stripe.Checkout.Session;
                console.log('Async payment failed for session:', session.id);

                // Handle payment failure
                // TODO: Notify customer and admin
                break;
            }

            default:
                console.log(`Unhandled event type: ${event.type}`);
        }

        return NextResponse.json({ received: true });
    } catch (error) {
        console.error('Webhook handler error:', error);
        return NextResponse.json(
            { error: 'Webhook handler failed' },
            { status: 500 }
        );
    }
}
