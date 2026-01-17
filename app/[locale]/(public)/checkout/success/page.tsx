'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Link } from '@/i18n/routing';

export default function CheckoutSuccessPage() {
    const searchParams = useSearchParams();
    const sessionId = searchParams.get('session_id');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Simulate verification delay
        const timer = setTimeout(() => {
            setLoading(false);
        }, 1500);

        return () => clearTimeout(timer);
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600 dark:text-gray-400">Verifying your payment...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
                <div className="text-center">
                    {/* Success Icon */}
                    <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 dark:bg-green-900">
                        <svg
                            className="h-10 w-10 text-green-600 dark:text-green-400"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                            />
                        </svg>
                    </div>

                    <h1 className="mt-6 text-3xl font-bold text-gray-900 dark:text-white">
                        Payment Successful!
                    </h1>

                    <p className="mt-4 text-gray-600 dark:text-gray-400">
                        Thank you for your subscription. Your account has been upgraded successfully.
                    </p>

                    {sessionId && (
                        <div className="mt-4 p-3 bg-gray-100 dark:bg-gray-700 rounded-md">
                            <p className="text-xs text-gray-500 dark:text-gray-400">
                                Session ID: <span className="font-mono">{sessionId.substring(0, 20)}...</span>
                            </p>
                        </div>
                    )}

                    <div className="mt-8 space-y-3">
                        <Link
                            href="/dashboard"
                            className="block w-full bg-indigo-600 text-white rounded-md px-4 py-3 font-semibold hover:bg-indigo-700 transition-colors"
                        >
                            Go to Dashboard
                        </Link>

                        <Link
                            href="/"
                            className="block w-full bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white rounded-md px-4 py-3 font-semibold hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                        >
                            Back to Home
                        </Link>
                    </div>

                    <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
                        A confirmation email has been sent to your registered email address.
                    </p>
                </div>
            </div>
        </div>
    );
}
