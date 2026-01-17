import { useTranslations } from 'next-intl';

export default function RetailPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-white dark:bg-gray-900 px-6 py-24 sm:py-32 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                        Intelligent Retail
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Anticipate customer needs and inspire loyalty. DBERP Retail empowers you to deliver seamless shopping experiences anywhere, anytime.
                    </p>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-orange-400 to-red-500 h-96 flex items-center justify-center text-white shadow-xl">
                        <div className="text-center">
                            <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                            <h3 className="text-3xl font-bold">Unified Commerce</h3>
                        </div>
                    </div>
                    <div>
                        <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">Seamless Customer Journeys</h3>
                        <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                            Connect digital and physical channels to create a single view of the customer. Optimize inventory across all locations and fulfill orders profitably.
                        </p>
                        <button className="bg-red-600 text-white rounded-md px-4 py-2 hover:bg-red-700 font-semibold transition">
                            Explore Retail Solutions
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
