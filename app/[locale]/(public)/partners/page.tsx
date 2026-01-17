import { useTranslations } from 'next-intl';

export default function PartnersPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Partner Ecosystem
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Innovate and grow with our robust partner ecosystem. Find the right partner for your needs or become a partner today.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24 text-center">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    <div className="p-10 border rounded-3xl dark:border-gray-800 bg-indigo-50 dark:bg-indigo-950/30">
                        <h3 className="text-2xl font-bold mb-4 text-indigo-900 dark:text-indigo-300">Find a Partner</h3>
                        <p className="mb-6 text-gray-700 dark:text-gray-300">Search our global network of certified partners to help you implement and run DBERP solutions.</p>
                        <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold">Search Directory</button>
                    </div>
                    <div className="p-10 border rounded-3xl dark:border-gray-800 bg-green-50 dark:bg-green-950/30">
                        <h3 className="text-2xl font-bold mb-4 text-green-900 dark:text-green-300">Become a Partner</h3>
                        <p className="mb-6 text-gray-700 dark:text-gray-300">Join our award-winning partner program and build your business with DBERP Cloud.</p>
                        <button className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold">Apply Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
}
