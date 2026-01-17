import { useTranslations } from 'next-intl';

export default function FinancialManagementPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Financial Management
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Innovate with new business models and run real-time finance. Ensure compliance and drive profitability.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-32">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                            Modern Finance for a Changing World
                        </h2>
                        <p className="mt-6 text-lg text-gray-600 dark:text-gray-300">
                            Traditional financial systems can't keep up. DBERP Cloud Finance gives you the agility to adapt to market changes instantly.
                        </p>
                        <ul role="list" className="mt-8 space-y-3 text-gray-600 dark:text-gray-400">
                            {['Real-time consolidation', 'Predictive analytics', 'Automated payables', 'Treasury management'].map((item) => (
                                <li key={item} className="flex gap-x-3">
                                    <svg className="h-6 w-5 flex-none text-indigo-600" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                        <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" clipRule="evenodd" />
                                    </svg>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-green-600 to-emerald-700 h-96 flex items-center justify-center text-white shadow-xl">
                            <div className="text-center">
                                <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                                <h3 className="text-3xl font-bold">Smart Finance Hub</h3>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
