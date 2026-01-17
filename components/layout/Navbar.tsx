'use client';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/routing'; // Use localized Link
import { usePathname } from 'next/navigation'; // This might return path with locale? Use from routing? 
// Actually 'next/navigation' usePathname returns full path. 
// next-intl usePathname returns path without locale.
// Let's use simple link highlighting for now.
import { useSession, signOut } from 'next-auth/react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { LanguageSelector } from '@/components/ui/LanguageSelector';

export function Navbar() {
    const t = useTranslations('Navbar');
    const { data: session } = useSession();

    const navigation = [
        {
            name: t('products'),
            href: '/products',
            children: [
                { name: t('ProductItems.erp'), href: '/products/erp' },
                { name: t('ProductItems.crm'), href: '/products/crm' },
                { name: t('ProductItems.scm'), href: '/products/scm' },
                { name: t('ProductItems.hcm'), href: '/products/hcm' },
                { name: t('ProductItems.finance'), href: '/products/financial-management' },
            ]
        },
        {
            name: t('industries'),
            href: '/industries',
            children: [
                { name: t('IndustryItems.automotive'), href: '/industries/automotive' },
                { name: t('IndustryItems.banking'), href: '/industries/banking' },
                { name: t('IndustryItems.retail'), href: '/industries/retail' },
            ]
        },
        { name: t('services'), href: '/services' },
        { name: t('learning'), href: '/learning' },
        { name: t('community'), href: '/community' },
        { name: t('partners'), href: '/partners' },
        { name: t('pricing'), href: '/pricing' },
        { name: t('about'), href: '/about' },
    ];

    return (
        <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 relative z-50">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 justify-between">
                    <div className="flex">
                        <div className="flex flex-shrink-0 items-center">
                            <Link href="/" className="text-xl font-bold text-indigo-600 dark:text-indigo-400">
                                DBERP Cloud
                            </Link>
                        </div>
                        <div className="hidden lg:ml-6 lg:flex lg:space-x-6">
                            {navigation.map((item) => (
                                <div key={item.href} className="group relative flex items-center h-full">
                                    <Link
                                        href={item.href}
                                        className="inline-flex items-center px-1 pt-1 text-sm font-medium text-gray-900 dark:text-gray-100 hover:text-indigo-600 border-b-2 border-transparent hover:border-indigo-600 h-full"
                                    >
                                        {item.name}
                                    </Link>

                                    {item.children && (
                                        <div className="absolute top-full left-0 w-64 pt-2 hidden group-hover:block">
                                            <div className="bg-white dark:bg-gray-800 shadow-xl rounded-md border border-gray-100 dark:border-gray-700 py-2">
                                                {item.children.map((child) => (
                                                    <Link
                                                        key={child.href}
                                                        href={child.href}
                                                        className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700"
                                                    >
                                                        {child.name}
                                                    </Link>
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="hidden lg:ml-6 lg:flex lg:items-center lg:space-x-4">

                        <LanguageSelector />
                        <ThemeToggle />

                        {session ? (
                            <div className="relative ml-3">
                                <button onClick={() => signOut()} className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-gray-300">
                                    {t('signOut')}
                                </button>
                            </div>
                        ) : (
                            <div className="flex space-x-2">
                                <Link href="/login" className="text-sm font-medium text-gray-500 hover:text-gray-900 dark:hover:text-gray-300">{t('login')}</Link>
                                <Link href="/signup" className="text-sm font-medium text-indigo-600 hover:text-indigo-500">{t('signup')}</Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
