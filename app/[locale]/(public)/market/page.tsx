import { useTranslations } from 'next-intl';

export default function MarketPage() {
    const t = useTranslations('Navbar'); // Reusing for now, will create specific later

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Market Overview</h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Real-time data for Stocks, Crypto, Forex, and Commodities.
                    </p>
                </div>
                {/* Placeholder for market widgets */}
                <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <h3 className="text-xl font-bold mb-4">Stocks</h3>
                        <p>Dow Jones, S&P 500, Nasdaq...</p>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <h3 className="text-xl font-bold mb-4">Crypto</h3>
                        <p>Bitcoin, Ethereum, Solana...</p>
                    </div>
                    <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-xl">
                        <h3 className="text-xl font-bold mb-4">Forex</h3>
                        <p>EUR/USD, GBP/USD, USD/JPY...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
