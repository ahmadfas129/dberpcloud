'use client';

import { useState } from 'react';
import { Link } from '@/i18n/routing';

export default function PricingPage() {
    const [loading, setLoading] = useState<string | null>(null);

    const plans = [
        {
            id: 'free',
            name: 'Free',
            price: '$0',
            period: '/month',
            features: [
                'Basic market data',
                'Limited API calls (100/day)',
                'Community support',
                'Basic charts'
            ],
            cta: 'Get Started',
            highlighted: false,
            requiresPayment: false
        },
        {
            id: 'professional',
            name: 'Professional',
            price: '$49',
            period: '/month',
            features: [
                'Real-time market data',
                'Unlimited API calls',
                'Priority support',
                'Advanced charts & analytics',
                'Portfolio tracking',
                'Custom alerts'
            ],
            cta: 'Start Free Trial',
            highlighted: true,
            requiresPayment: true
        },
        {
            id: 'enterprise',
            name: 'Enterprise',
            price: '$199',
            period: '/month',
            features: [
                'Everything in Professional',
                'Dedicated account manager',
                'Custom integrations',
                'White-label options',
                'SLA guarantee',
                'Advanced security'
            ],
            cta: 'Contact Sales',
            highlighted: false,
            requiresPayment: true
        }
    ];

    const handleCheckout = async (planId: string, planName: string) => {
        setLoading(planId);

        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    priceId: planId,
                    planName: planName,
                }),
            });

            const data = await response.json();

            if (data.url) {
                // Redirect to Stripe Checkout
                window.location.href = data.url;
            } else {
                throw new Error('No checkout URL received');
            }
        } catch (error) {
            console.error('Checkout error:', error);
            alert('Failed to start checkout. Please try again.');
            setLoading(null);
        }
    };

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                <div className="mx-auto max-w-4xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-600 dark:text-indigo-400">Pricing</h2>
                    <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
                        Choose the right plan for you
                    </p>
                </div>
                <p className="mx-auto mt-6 max-w-2xl text-center text-lg leading-8 text-gray-600 dark:text-gray-300">
                    Access real-time financial data, advanced analytics, and powerful tools to make informed decisions.
                </p>

                <div className="isolate mx-auto mt-16 grid max-w-md grid-cols-1 gap-y-8 sm:mt-20 lg:mx-0 lg:max-w-none lg:grid-cols-3 gap-8">
                    {plans.map((plan) => (
                        <div
                            key={plan.name}
                            className={`rounded-3xl p-8 xl:p-10 ${plan.highlighted
                                ? 'bg-indigo-600 ring-2 ring-indigo-600'
                                : 'bg-white dark:bg-gray-800 ring-1 ring-gray-200 dark:ring-gray-700'
                                }`}
                        >
                            <div className="flex items-center justify-between gap-x-4">
                                <h3
                                    className={`text-lg font-semibold leading-8 ${plan.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'
                                        }`}
                                >
                                    {plan.name}
                                </h3>
                                {plan.highlighted && (
                                    <p className="rounded-full bg-white/10 px-2.5 py-1 text-xs font-semibold leading-5 text-white">
                                        Most popular
                                    </p>
                                )}
                            </div>
                            <p className="mt-4 flex items-baseline gap-x-2">
                                <span
                                    className={`text-5xl font-bold tracking-tight ${plan.highlighted ? 'text-white' : 'text-gray-900 dark:text-white'
                                        }`}
                                >
                                    {plan.price}
                                </span>
                                <span
                                    className={`text-base font-semibold leading-7 ${plan.highlighted ? 'text-white' : 'text-gray-600 dark:text-gray-400'
                                        }`}
                                >
                                    {plan.period}
                                </span>
                            </p>
                            <ul
                                role="list"
                                className={`mt-8 space-y-3 text-sm leading-6 ${plan.highlighted ? 'text-white' : 'text-gray-600 dark:text-gray-300'
                                    }`}
                            >
                                {plan.features.map((feature) => (
                                    <li key={feature} className="flex gap-x-3">
                                        <svg
                                            className={`h-6 w-5 flex-none ${plan.highlighted ? 'text-white' : 'text-indigo-600 dark:text-indigo-400'
                                                }`}
                                            viewBox="0 0 20 20"
                                            fill="currentColor"
                                        >
                                            <path
                                                fillRule="evenodd"
                                                d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
                                                clipRule="evenodd"
                                            />
                                        </svg>
                                        {feature}
                                    </li>
                                ))}
                            </ul>
                            {plan.requiresPayment ? (
                                <button
                                    onClick={() => handleCheckout(plan.id, plan.name)}
                                    disabled={loading === plan.id}
                                    className={`mt-8 block w-full rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-50 disabled:cursor-not-allowed ${plan.highlighted
                                        ? 'bg-white text-indigo-600 hover:bg-gray-100 focus-visible:outline-white'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400'
                                        }`}
                                >
                                    {loading === plan.id ? 'Processing...' : plan.cta}
                                </button>
                            ) : (
                                <Link
                                    href="/signup"
                                    className={`mt-8 block rounded-md px-3 py-2 text-center text-sm font-semibold leading-6 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 ${plan.highlighted
                                        ? 'bg-white text-indigo-600 hover:bg-gray-100 focus-visible:outline-white'
                                        : 'bg-indigo-600 text-white hover:bg-indigo-500 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:hover:bg-indigo-400'
                                        }`}
                                >
                                    {plan.cta}
                                </Link>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

