import { Link } from '@/i18n/routing';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900">
            {/* Sidebar placeholder */}
            <aside className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 hidden md:block">
                <div className="p-6">
                    <h2 className="text-lg font-bold">Admin Panel</h2>
                </div>
                <nav className="mt-6 px-4 space-y-2">
                    <Link href="/admin/dashboard" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Dashboard</Link>
                    <Link href="/admin/users" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Users</Link>
                    <Link href="/admin/blog" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Blog</Link>
                    <Link href="/admin/pricing" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Pricing</Link>
                    <Link href="/admin/translations" className="block p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700">Translations</Link>
                </nav>
            </aside>

            <div className="flex-grow flex flex-col">
                <header className="h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6">
                    <button className="md:hidden">Menu</button>
                    <div className="flex items-center space-x-4">
                        {/* Admin user info etc */}
                        <Link href="/" className="text-sm text-blue-500">Back to Site</Link>
                    </div>
                </header>

                <main className="p-6 overflow-auto">
                    {children}
                </main>
            </div>
        </div>
    );
}
