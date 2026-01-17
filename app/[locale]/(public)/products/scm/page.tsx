import { useTranslations } from 'next-intl';

export default function SCMPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Supply Chain Management
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Design, plan, and operate a resilient and sustainable supply chain. React proactively to disruptions and ensure business continuity.
                        </p>
                    </div>
                </div>
            </div>

            <div className="bg-gray-900 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:mx-0">
                        <h2 className="text-base font-semibold leading-7 text-indigo-400">Resilience & Sustainability</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">Master your supply network</p>
                        <p className="mt-6 text-lg leading-8 text-gray-300">
                            From product design to last-mile delivery, gain visibility and control over your entire value chain.
                        </p>
                    </div>
                    <dl className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 text-base leading-7 text-gray-300 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                        {[
                            { name: 'Supply Chain Planning', desc: 'Forecast demand accurately and optimize inventory levels.' },
                            { name: 'Logistics', desc: 'Streamline transportation and warehousing for on-time delivery.' },
                            { name: 'Manufacturing', desc: 'Optimize production processes and improve asset efficiency.' },
                        ].map((item) => (
                            <div key={item.name} className="flex flex-col">
                                <dt className="font-semibold text-white">{item.name}</dt>
                                <dd className="mt-1 flex flex-auto flex-col text-base leading-7 text-gray-400">
                                    <p className="flex-auto">{item.desc}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                <div className="mt-16 relative rounded-2xl overflow-hidden bg-gradient-to-br from-blue-600 to-indigo-700 h-96 flex items-center justify-center text-white shadow-xl">
                    <div className="text-center">
                        <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg>
                        <h3 className="text-3xl font-bold">SCM Control Tower</h3>
                        <p className="mt-2 text-blue-100">Real-time visibility across the globe</p>
                    </div>
                </div>
            </div>
        </div>
    );
}
