export default function NewsPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Financial News</h2>
                    <p className="mt-2 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Latest market updates and economic events.
                    </p>
                </div>
                <div className="mt-16 space-y-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="flex gap-4 p-4 border rounded-lg hover:shadow-lg transition">
                            <div className="w-32 h-20 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                            <div className="text-left">
                                <h3 className="font-bold text-lg">Market Rally Continues as Tech Stocks Surge</h3>
                                <p className="text-sm text-gray-500">2 hours ago</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
