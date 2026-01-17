import { useTranslations } from 'next-intl';

export default function LearningPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Learning & Certification
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Build the skills you need to succeed. Explore flexible learning options and get certified on DBERP Cloud solutions.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {[
                        { title: 'Free Digital Learning', desc: 'Access hundreds of free courses on our Learning Hub.' },
                        { title: 'Guided Training', desc: 'Instructor-led training for deep dives into complex topics.' },
                        { title: 'Global Certification', desc: 'Validate your expertise with industry-recognized certifications.' }
                    ].map(item => (
                        <div key={item.title} className="p-8 border rounded-2xl dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
