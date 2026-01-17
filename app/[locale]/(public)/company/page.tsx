export default function CompanyPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Company Analysis</h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Search for company profiles, financials, and executives.
                    </p>
                    <div className="mt-8">
                        <input type="text" placeholder="Search symbol (e.g. AAPL)..." className="w-full max-w-md px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700" />
                    </div>
                </div>
            </div>
        </div>
    );
}
