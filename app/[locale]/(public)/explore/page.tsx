import { useTranslations } from 'next-intl';

export default function ExplorePage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Explore DBERP
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Discover the latest innovations, trends, and insights. Deep dive into the technologies shaping the future of business.
                        </p>
                    </div>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[
                        { category: 'Innovation', title: 'Generative AI in Enterprise', desc: 'How AI is rewriting the rules of business efficiency.' },
                        { category: 'Sustainability', title: 'Green Ledger', desc: 'Accounting for carbon as accurately as you account for cash.' },
                        { category: 'Cloud', title: 'Clean Core Strategy', desc: 'Keep your ERP clean and innovate on the cloud platform.' },
                        { category: 'Future of Work', title: 'Skills-Based Organization', desc: 'Moving beyond roles to a dynamic skills-based approach.' },
                        { category: 'Industry', title: 'Automotive Network', desc: 'Connecting the entire automotive value chain.' },
                        { category: 'Technology', title: 'Data Fabric', desc: 'Unified data management without replication.' }
                    ].map((article, idx) => (
                        <div key={idx} className="flex flex-col overflow-hidden rounded-lg shadow-lg dark:shadow-gray-800 border border-gray-200 dark:border-gray-700">
                            <div className="flex-1 bg-white dark:bg-gray-800 p-6 flex flex-col justify-between">
                                <div className="flex-1">
                                    <p className="text-sm font-medium text-indigo-600 dark:text-indigo-400">
                                        {article.category}
                                    </p>
                                    <div className="block mt-2">
                                        <p className="text-xl font-semibold text-gray-900 dark:text-white">
                                            {article.title}
                                        </p>
                                        <p className="mt-3 text-base text-gray-500 dark:text-gray-400">
                                            {article.desc}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-6 flex items-center">
                                    <button className="text-base font-semibold text-indigo-600 dark:text-indigo-400 hover:text-indigo-500">
                                        Read more <span aria-hidden="true">→</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
