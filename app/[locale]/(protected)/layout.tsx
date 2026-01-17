import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function UserDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const t = useTranslations('Dashboard');

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900">
            {/* Top Navigation for Dashboard */}
            <nav className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 justify-between">
                        <div className="flex">
                            <div className="flex flex-shrink-0 items-center">
                                <Link href="/dashboard" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                                    {t('title')}
                                </Link>
                            </div>
                            <div className="hidden sm:ml-6 sm:flex sm:space-x-8">
                                <Link
                                    href="/dashboard"
                                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 dark:text-white border-b-2 border-indigo-500"
                                >
                                    {t('overview')}
                                </Link>
                                <Link
                                    href="/dashboard/portfolio"
                                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300"
                                >
                                    {t('portfolio')}
                                </Link>
                                <Link
                                    href="/dashboard/watchlist"
                                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300"
                                >
                                    {t('watchlist')}
                                </Link>
                                <Link
                                    href="/dashboard/settings"
                                    className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-500 dark:text-gray-400 hover:text-gray-700 hover:border-gray-300"
                                >
                                    {t('settings')}
                                </Link>
                            </div>
                        </div>
                        <div className="flex items-center">
                            {/* Short link back to main site */}
                            <Link href="/" className="text-sm text-gray-500 hover:text-gray-900 dark:hover:text-gray-100">
                                {t('backToHome')}
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <main className="py-10">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
