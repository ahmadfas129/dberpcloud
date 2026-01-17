import { useTranslations } from 'next-intl';

export default function CommunityPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            DBERP Community
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Connect with thousands of experts, peers, and partners. Ask questions, share knowledge, and innovate together.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
                    {[
                        { title: 'Blogs', desc: 'Read the latest insights from product experts.' },
                        { title: 'Q&A', desc: 'Get answers to your technical questions.' },
                        { title: 'Groups', desc: 'Join interest groups based on industry or product.' },
                        { title: 'Events', desc: 'Register for upcoming community events and webinars.' }
                    ].map(item => (
                        <div key={item.title} className="p-6 border rounded-2xl dark:border-gray-800 bg-gray-50 dark:bg-gray-800/50">
                            <h3 className="text-lg font-bold mb-2 text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
