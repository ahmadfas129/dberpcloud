import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing';

export default function ERPPage() {
    const t = useTranslations('Products');

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            {/* Hero Section */}
            <div className="relative isolate overflow-hidden bg-gradient-to-b from-indigo-100/20 pt-14 dark:from-indigo-950/20">
                <div className="mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-6xl">
                            Intelligent Cloud ERP
                        </h1>
                        <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                            Run your business at its best. DBERP Cloud ERP brings together finance, supply chain, and HR in one unified solution.
                        </p>
                        <div className="mt-10 flex items-center justify-center gap-x-6">
                            <Link
                                href="/signup"
                                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            >
                                Request Demo
                            </Link>
                            <Link href="/pricing" className="text-sm font-semibold leading-6 text-gray-900 dark:text-white">
                                View Pricing <span aria-hidden="true">→</span>
                            </Link>
                        </div>
                    </div>
                    <div className="mt-16 flow-root sm:mt-24">
                        <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 dark:bg-white/5 dark:ring-white/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                            <img
                                src="/erp-dashboard.png"
                                alt="App screenshot"
                                width={2432}
                                height={1442}
                                className="rounded-md shadow-2xl ring-1 ring-gray-900/10 dark:ring-white/10"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Feature Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
                <div className="mx-auto max-w-2xl lg:text-center">
                    <h2 className="text-base font-semibold leading-7 text-indigo-600 dark:text-indigo-400">Core Modules</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
                        Everything you need to run your business
                    </p>
                    <p className="mt-6 text-lg leading-8 text-gray-600 dark:text-gray-300">
                        Modular, scalable, and integrated. Switch on the capabilities you need, when you need them.
                    </p>
                </div>
                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {[
                            {
                                name: 'Financial Management',
                                description: 'Automate accounting, control costs, and reduce risk with real-time financial monitoring.',
                                icon: '💰',
                            },
                            {
                                name: 'Supply Chain',
                                description: 'Improve visibility and agility across your digital supply chain from design to operation.',
                                icon: '🚚',
                            },
                            {
                                name: 'Sales & Procurement',
                                description: 'Streamline purchasing and amplify sales performance with integrated order management.',
                                icon: '🤝',
                            },
                        ].map((feature) => (
                            <div key={feature.name} className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900 dark:text-white">
                                    <span className="text-2xl">{feature.icon}</span>
                                    {feature.name}
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-300">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-indigo-600 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <dl className="grid grid-cols-1 gap-x-8 gap-y-16 text-center lg:grid-cols-3">
                        <div className="mx-auto flex max-w-xs flex-col gap-y-4">
                            <dt className="text-base leading-7 text-indigo-200">Efficiency Gain</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">45%</dd>
                        </div>
                        <div className="mx-auto flex max-w-xs flex-col gap-y-4">
                            <dt className="text-base leading-7 text-indigo-200">Cost Reduction</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">30%</dd>
                        </div>
                        <div className="mx-auto flex max-w-xs flex-col gap-y-4">
                            <dt className="text-base leading-7 text-indigo-200">Faster Close</dt>
                            <dd className="order-first text-3xl font-semibold tracking-tight text-white sm:text-5xl">2x</dd>
                        </div>
                    </dl>
                </div>
            </div>
        </div>
    );
}
