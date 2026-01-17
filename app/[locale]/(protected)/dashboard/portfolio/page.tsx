import { useTranslations } from 'next-intl';

export default function PortfolioPage() {
    const t = useTranslations('Dashboard');

    return (
        <div className="space-y-6">
            <header>
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
                    {t('portfolio')}
                </h1>
                <p className="mt-2 text-gray-600 dark:text-gray-400">
                    Manage and track your investment portfolio
                </p>
            </header>

            <div className="bg-white dark:bg-gray-800 shadow sm:rounded-lg p-8">
                <div className="text-center">
                    <svg
                        className="mx-auto h-12 w-12 text-gray-400"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                        />
                    </svg>
                    <h3 className="mt-2 text-sm font-semibold text-gray-900 dark:text-white">
                        Portfolio Coming Soon
                    </h3>
                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Portfolio tracking features will be available here.
                    </p>
                </div>
            </div>
        </div>
    );
}
