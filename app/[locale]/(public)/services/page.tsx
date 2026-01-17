import { useTranslations } from 'next-intl';

export default function ServicesPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="relative isolate px-6 pt-14 lg:px-8">
                <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
                    <div className="text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Transform and Support Services
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Navigate your digital transformation with confidence. Our expert services and support teams are here to guide you every step of the way.
                        </p>
                    </div>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                    {[
                        { title: 'Advisory Services', desc: 'Strategic guidance to align technology with business goals.' },
                        { title: 'Implementation', desc: 'Expert deployment of your DBERP Cloud solutions.' },
                        { title: 'Premium Support', desc: '24/7 dedicated support for mission-critical operations.' }
                    ].map(service => (
                        <div key={service.title} className="p-8 border rounded-2xl dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition">
                            <h3 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">{service.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{service.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
