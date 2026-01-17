import { Link } from '@/i18n/routing';

export default function ProductsPage() {
    const products = [
        {
            name: 'ERP',
            title: 'Enterprise Resource Planning',
            description: 'Run your entire business on one integrated platform with real-time insights.',
            features: ['Financial Management', 'Supply Chain', 'Manufacturing', 'Procurement'],
            href: '/products/erp',
            color: 'from-blue-500 to-indigo-600'
        },
        {
            name: 'CRM',
            title: 'Customer Relationship Management',
            description: 'Deliver exceptional customer experiences across sales, service, and marketing.',
            features: ['Sales Automation', 'Marketing Cloud', 'Service Management', 'Commerce'],
            href: '/products/crm',
            color: 'from-purple-500 to-pink-600'
        },
        {
            name: 'SCM',
            title: 'Supply Chain Management',
            description: 'Build resilient, sustainable supply chains with end-to-end visibility.',
            features: ['Planning', 'Logistics', 'Manufacturing', 'Asset Management'],
            href: '/products/scm',
            color: 'from-green-500 to-teal-600'
        },
        {
            name: 'HCM',
            title: 'Human Capital Management',
            description: 'Put people at the center with intelligent HR and talent management.',
            features: ['Core HR', 'Talent Management', 'Payroll', 'Workforce Planning'],
            href: '/products/hcm',
            color: 'from-orange-500 to-red-600'
        },
        {
            name: 'Finance',
            title: 'Financial Management',
            description: 'Modern finance for a changing world with real-time analytics and automation.',
            features: ['Accounting', 'Treasury', 'Risk Management', 'Financial Planning'],
            href: '/products/financial-management',
            color: 'from-cyan-500 to-blue-600'
        },
    ];

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 text-white py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl mb-6">
                            Intelligent Business Applications
                        </h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                            Discover cloud ERP, CRM, HCM, and supply chain solutions that help you run your business at its best.
                        </p>
                    </div>
                </div>
            </section>

            {/* Products Grid */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="space-y-16">
                        {products.map((product, index) => (
                            <div
                                key={product.name}
                                className={`grid lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                                    }`}
                            >
                                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                                    <div className="inline-block px-4 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-700 dark:text-indigo-300 rounded-full text-sm font-semibold mb-4">
                                        {product.name}
                                    </div>
                                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                                        {product.title}
                                    </h2>
                                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-6">
                                        {product.description}
                                    </p>
                                    <ul className="space-y-3 mb-8">
                                        {product.features.map((feature) => (
                                            <li key={feature} className="flex items-center text-gray-700 dark:text-gray-300">
                                                <svg className="w-5 h-5 text-green-500 mr-3" fill="currentColor" viewBox="0 0 20 20">
                                                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                </svg>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                    <Link
                                        href={product.href}
                                        className="inline-flex items-center bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-indigo-500 transition"
                                    >
                                        Learn More
                                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </Link>
                                </div>
                                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                                    <div className={`relative h-96 rounded-2xl bg-gradient-to-br ${product.color} flex items-center justify-center shadow-2xl`}>
                                        <div className="text-white text-center p-8">
                                            <div className="text-8xl mb-4">
                                                {product.name === 'ERP' && '💼'}
                                                {product.name === 'CRM' && '👥'}
                                                {product.name === 'SCM' && '🚚'}
                                                {product.name === 'HCM' && '🎯'}
                                                {product.name === 'Finance' && '💰'}
                                            </div>
                                            <h3 className="text-3xl font-bold">{product.name}</h3>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gray-50 dark:bg-gray-800">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
                        Ready to Get Started?
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
                        Explore our solutions and find the right fit for your business.
                    </p>
                    <div className="flex flex-wrap justify-center gap-4">
                        <Link
                            href="/signup"
                            className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-500 transition"
                        >
                            Start Free Trial
                        </Link>
                        <Link
                            href="/services"
                            className="bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 border-2 border-indigo-600 dark:border-indigo-400 px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
                        >
                            Contact Sales
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
