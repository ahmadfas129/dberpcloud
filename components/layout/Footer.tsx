export function Footer() {
    return (
        <footer className="bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800">
            <div className="mx-auto max-w-7xl overflow-hidden px-6 py-20 sm:py-24 lg:px-8">
                <nav className="-mb-6 columns-2 sm:flex sm:justify-center sm:space-x-12" aria-label="Footer">
                    <div className="pb-6">
                        <a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">About</a>
                    </div>
                    <div className="pb-6">
                        <a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">Blog</a>
                    </div>
                    <div className="pb-6">
                        <a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">API</a>
                    </div>
                    <div className="pb-6">
                        <a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">Privacy</a>
                    </div>
                    <div className="pb-6">
                        <a href="#" className="text-sm leading-6 text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-300">Terms</a>
                    </div>
                </nav>
                <div className="mt-10 justify-center flex space-x-10">
                    {/* Social links placeholder */}
                </div>
                <p className="mt-10 text-center text-xs leading-5 text-gray-500 dark:text-gray-400">
                    &copy; 2026 DBERP Cloud. All rights reserved. Data provided by Financial Modeling Prep.
                </p>
            </div>
        </footer>
    );
}
