import { Link } from '@/i18n/routing';

export default function IndustriesPage() {
    const industries = [
        {
            name: 'Automotive',
            tagline: 'Drive the Future of Mobility',
            description: 'Transform your automotive business with intelligent solutions for manufacturing, supply chain, and connected vehicles.',
            solutions: ['Smart Manufacturing', 'Connected Mobility', 'Sustainable Supply Chain', 'After-Sales Service'],
            href: '/industries/automotive',
            icon: '🚗',
            stats: { companies: '500+', efficiency: '35%' }
        },
        {
            name: 'Banking',
            tagline: 'Banking for the Digital Age',
            description: 'Modernize core banking, enhance customer experience, and ensure regulatory compliance.',
            solutions: ['Core Banking', 'Digital Channels', 'Risk & Compliance', 'Payments'],
            href: '/industries/banking',
            icon: '🏦',
            stats: { institutions: '1,200+', automation: '60%' }
        },
        {
            name: 'Retail',
            tagline: 'Unified Commerce Experiences',
            description: 'Create seamless shopping experiences across all channels with intelligent retail solutions.',
            solutions: ['Omnichannel Commerce', 'Merchandising', 'Store Operations', 'Customer Loyalty'],
            href: '/industries/retail',
            icon: '🛍️',
            stats: { retailers: '3,000+', growth: '45%' }
        },
        {
            name: 'Manufacturing',
            tagline: 'Industry 4.0 Excellence',
            description: 'Optimize production, quality, and maintenance with smart manufacturing solutions.',
            solutions: ['Production Planning', 'Quality Management', 'Asset Management', 'IoT Integration'],
            href: '/industries/manufacturing',
            icon: '🏭',
            stats: { plants: '5,000+', uptime: '98%' }
        },
        {
            name: 'Healthcare',
            tagline: 'Patient-Centered Care',
            description: 'Improve patient outcomes and operational efficiency with healthcare-specific solutions.',
            solutions: ['Patient Management', 'Clinical Operations', 'Supply Chain', 'Analytics'],
            href: '/industries/healthcare',
            icon: '🏥',
            stats: { providers: '800+', satisfaction: '92%' }
        },
        {
            name: 'Public Sector',
            tagline: 'Digital Government',
            description: 'Modernize public services and improve citizen engagement with digital solutions.',
            solutions: ['Citizen Services', 'Financial Management', 'Procurement', 'Analytics'],
            href: '/industries/public-sector',
            icon: '🏛️',
            stats: { agencies: '400+', digitization: '70%' }
        },
    ];

    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            {/* Hero Section */}
            <section className="bg-gradient-to-br from-teal-600 via-blue-600 to-indigo-700 text-white py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center">
                        <h1 className="text-5xl font-bold tracking-tight sm:text-6xl mb-6">
                            Industry Solutions
                        </h1>
                        <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                            Tailored solutions designed for your industry's unique challenges and opportunities.
                        </p>
                    </div>
                </div>
            </section>

            {/* Industries Grid */}
            <section className="py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {industries.map((industry) => (
                            <Link
                                key={industry.name}
                                href={industry.href}
                                className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-2xl transition overflow-hidden border border-gray-200 dark:border-gray-700"
                            >
                                {/* Icon Header */}
                                <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-8 text-center">
                                    <div className="text-7xl mb-2">{industry.icon}</div>
                                    <h3 className="text-2xl font-bold text-white">{industry.name}</h3>
                                </div>

                                {/* Content */}
                                <div className="p-6">
                                    <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 mb-2">
                                        {industry.tagline}
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-300 mb-4">
                                        {industry.description}
                                    </p>

                                    {/* Solutions List */}
                                    <div className="mb-4">
                                        <p className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Solutions:</p>
                                        <ul className="space-y-1">
                                            {industry.solutions.slice(0, 3).map((solution) => (
                                                <li key={solution} className="text-sm text-gray-600 dark:text-gray-400 flex items-center">
                                                    <svg className="w-4 h-4 text-green-500 mr-2" fill="currentColor" viewBox="0 0 20 20">
                                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                                    </svg>
                                                    {solution}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Stats */}
                                    <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                                        {Object.entries(industry.stats).map(([key, value]) => (
                                            <div key={key}>
                                                <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{value}</div>
                                                <div className="text-xs text-gray-500 dark:text-gray-400 capitalize">{key.replace('_', ' ')}</div>
                                            </div>
                                        ))}
                                    </div>

                                    {/* CTA */}
                                    <div className="mt-4 text-indigo-600 dark:text-indigo-400 font-semibold flex items-center group-hover:translate-x-1 transition">
                                        Explore {industry.name}
                                        <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
                    <h2 className="text-4xl font-bold mb-6">
                        Don't See Your Industry?
                    </h2>
                    <p className="text-xl text-blue-100 mb-8">
                        Our solutions are flexible and can be tailored to any industry. Let's discuss your specific needs.
                    </p>
                    <Link
                        href="/services"
                        className="inline-block bg-white text-indigo-600 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
                    >
                        Contact Our Experts
                    </Link>
                </div>
            </section>
        </div>
    );
}
