import { Link } from '@/i18n/routing';
import { getTranslations } from 'next-intl/server';
import { auth } from '@/auth';

export default async function Home() {
  const session = await auth();
  const t = await getTranslations('HomePage');

  return (
    <main className="bg-white dark:bg-gray-900">
      {/* Hero Section - SAP Style */}
      <section className="relative bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6">
                Run Your Business at Its Best
              </h1>
              <p className="text-xl text-blue-100 mb-8 leading-relaxed">
                DBERP Cloud brings together finance, supply chain, HR, and customer experience in one intelligent ERP platform.
              </p>

              {/* Search Bar */}
              <div className="mb-8">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search for products, solutions, industries..."
                    className="w-full px-6 py-4 text-lg rounded-lg bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  />
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-white text-indigo-700 px-6 py-2 rounded-md font-semibold hover:bg-blue-50 transition">
                    Search
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link
                  href="/products/erp"
                  className="bg-white text-indigo-700 px-8 py-4 rounded-lg font-semibold hover:bg-blue-50 transition shadow-lg"
                >
                  Explore ERP Solutions
                </Link>
                <Link
                  href="/pricing"
                  className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition"
                >
                  View Pricing
                </Link>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-400 to-purple-500 rounded-2xl blur-3xl opacity-30"></div>
                <img
                  src="/hero.png"
                  alt="ERP Dashboard"
                  className="relative rounded-2xl shadow-2xl border border-white/20"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Solutions */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">SOLUTIONS</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Intelligent Enterprise Solutions
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'ERP', desc: 'Unified business management', icon: '💼', href: '/products/erp' },
              { title: 'CRM', desc: 'Customer experience excellence', icon: '👥', href: '/products/crm' },
              { title: 'Supply Chain', desc: 'End-to-end visibility', icon: '🚚', href: '/products/scm' },
              { title: 'Human Capital', desc: 'Empower your workforce', icon: '🎯', href: '/products/hcm' },
            ].map((solution) => (
              <Link
                key={solution.title}
                href={solution.href}
                className="group bg-white dark:bg-gray-900 p-8 rounded-xl shadow-md hover:shadow-xl transition border border-gray-200 dark:border-gray-700"
              >
                <div className="text-5xl mb-4">{solution.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition">
                  {solution.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">{solution.desc}</p>
                <div className="mt-4 text-indigo-600 dark:text-indigo-400 font-semibold flex items-center">
                  Learn more <span className="ml-2 group-hover:translate-x-1 transition">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-base font-semibold text-indigo-600 dark:text-indigo-400">INDUSTRIES</h2>
            <p className="mt-2 text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
              Industry-Specific Solutions
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Automotive', desc: 'Drive innovation in mobility', img: '🚗', href: '/industries/automotive' },
              { title: 'Banking', desc: 'Transform financial services', img: '🏦', href: '/industries/banking' },
              { title: 'Retail', desc: 'Unified commerce experiences', img: '🛍️', href: '/industries/retail' },
            ].map((industry) => (
              <Link
                key={industry.title}
                href={industry.href}
                className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-700 p-8 hover:shadow-2xl transition"
              >
                <div className="text-6xl mb-4">{industry.img}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {industry.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4">{industry.desc}</p>
                <div className="text-indigo-600 dark:text-indigo-400 font-semibold flex items-center">
                  Explore <span className="ml-2 group-hover:translate-x-1 transition">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-indigo-700">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center text-white">
            {[
              { stat: '25,000+', label: 'Customers Worldwide' },
              { stat: '98%', label: 'Customer Satisfaction' },
              { stat: '150+', label: 'Countries' },
              { stat: '50+', label: 'Years of Innovation' },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-5xl font-bold mb-2">{item.stat}</div>
                <div className="text-blue-200">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-800">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Transform Your Business?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
            Join thousands of companies running their business on DBERP Cloud.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/signup"
              className="bg-indigo-600 text-white px-8 py-4 rounded-lg font-semibold hover:bg-indigo-500 transition shadow-lg"
            >
              Start Free Trial
            </Link>
            <Link
              href="/services"
              className="bg-white dark:bg-gray-900 text-indigo-600 dark:text-indigo-400 border-2 border-indigo-600 dark:border-indigo-400 px-8 py-4 rounded-lg font-semibold hover:bg-indigo-50 dark:hover:bg-gray-700 transition"
            >
              Talk to an Expert
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
