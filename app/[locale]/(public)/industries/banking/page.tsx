import { useTranslations } from 'next-intl';

export default function BankingPage() {
    return (
        <div className="bg-white dark:bg-gray-900 min-h-screen">
            <div className="px-6 py-24 sm:py-32 lg:px-8 bg-blue-900 text-white">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-4xl font-bold tracking-tight sm:text-6xl">Banking for the Digital Age</h2>
                    <p className="mt-6 text-lg leading-8 text-blue-200">
                        Modernize core banking, deliver superior customer experiences, and manage risk with intelligent insights.
                    </p>
                </div>
            </div>
            <div className="mx-auto max-w-7xl px-6 lg:px-8 py-24">
                <div className="grid grid-cols-1 gap-12 lg:grid-cols-3">
                    {[
                        { title: 'Corporate Banking', desc: 'Streamline lending, treasury, and cash management for corporate clients.' },
                        { title: 'Retail Banking', desc: 'Deliver personalized omnichannel experiences to grow your retail base.' },
                        { title: 'Payments', desc: 'Enable real-time payments and cross-border transactions securely.' },
                    ].map((item) => (
                        <div key={item.title} className="p-8 border border-gray-200 dark:border-gray-800 rounded-2xl">
                            <h3 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">{item.title}</h3>
                            <p className="text-gray-600 dark:text-gray-400">{item.desc}</p>
                        </div>
                    ))}
                </div>

                <div className="mt-24">
                    <div className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-slate-700 to-slate-900 h-96 flex items-center justify-center text-white shadow-xl">
                        <div className="text-center">
                            <svg className="w-24 h-24 mx-auto mb-4 opacity-80" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10h16v11H4V10z" /></svg>
                            <h3 className="text-3xl font-bold">Next-Gen Banking Platform</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
