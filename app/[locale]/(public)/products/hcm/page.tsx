import { useTranslations } from 'next-intl';

export default function HCMPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                <div className="mx-auto max-w-2xl text-center">
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                        Human Capital Management
                    </h1>
                    <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Put your people at the center of your transformation. Recruit, develop, and retain the best talent with cloud HR.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {[
                            { name: 'Core HR & Payroll', desc: 'Simplify HR operations and ensure compliant payroll globally.', icon: '👥' },
                            { name: 'Talent Management', desc: 'Attract the right people and help them grow with continuous learning.', icon: '📈' },
                            { name: 'Workforce Planning', desc: 'Align your workforce strategy with business goals using real-time data.', icon: '🎯' },
                        ].map((feature) => (
                            <div key={feature.name} className="flex flex-col bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                    <span className="text-3xl">{feature.icon}</span>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                                    <p className="flex-auto">{feature.desc}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <div className="mt-16 relative rounded-2xl overflow-hidden bg-gradient-to-br from-purple-500 to-pink-600 h-96 flex items-center justify-center text-white shadow-xl">
                    <div className="text-center">
                        <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
                        <h3 className="text-3xl font-bold">Employee Experience Platform</h3>
                    </div>
                </div>
            </div>
        </div>
    );
}
