export default function AdminDashboard() {
    return (
        <div>
            <h1 className="text-2xl font-bold mb-4">Overview</h1>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <p className="text-sm text-gray-500">Total Users</p>
                    <p className="text-3xl font-bold">1,234</p>
                </div>
                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <p className="text-sm text-gray-500">API Calls</p>
                    <p className="text-3xl font-bold">45.6k</p>
                </div>
                <div className="p-6 bg-white dark:bg-gray-800 rounded-lg shadow">
                    <p className="text-sm text-gray-500">Revenue</p>
                    <p className="text-3xl font-bold">$12,345</p>
                </div>
            </div>

            <div className="mt-8 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
                <div className="space-y-4">
                    {/* Placeholder for logs */}
                    <p className="text-sm text-gray-400">Loading activity...</p>
                </div>
            </div>
        </div>
    );
}
