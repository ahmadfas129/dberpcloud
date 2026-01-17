import { NextRequest, NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2025-12-15.clover',
});

export async function POST(request: NextRequest) {
    try {
        const { priceId, planName } = await request.json();

        // Get the origin for the success/cancel URLs
        const origin = request.headers.get('origin') || 'http://localhost:3000';

        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: `${planName} Plan`,
                            description: `Subscription to ${planName} plan`,
                        },
                        unit_amount: priceId === 'professional' ? 4900 : 19900, // Amount in cents
                        recurring: {
                            interval: 'month',
                        },
                    },
                    quantity: 1,
                },
            ],
            mode: 'subscription',
            success_url: `${origin}/en/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${origin}/en/pricing?canceled=true`,
            metadata: {
                planName: planName,
            },
        });

        return NextResponse.json({ sessionId: session.id, url: session.url });
    } catch (error: any) {
        console.error('Stripe checkout error:', error);
        return NextResponse.json(
            { error: error.message || 'Failed to create checkout session' },
            { status: 500 }
        );
    }
}
