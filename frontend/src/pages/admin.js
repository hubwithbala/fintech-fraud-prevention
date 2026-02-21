import LiveAlerts from '../components/dashboard/LiveAlerts';
// You would also import Heatmap and Chart components here

export default function AdminDashboard() {
    return (
        <div className="min-h-screen bg-gray-950 p-8">
            <header className="mb-8 border-b border-gray-800 pb-4">
                <h1 className="text-3xl font-bold text-white">Security & Intelligence Command Center</h1>
                <p className="text-gray-400">Real-time fraud monitoring and forensic tracking.</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Left Column: Live WebSockets */}
                <div className="lg:col-span-1">
                    <LiveAlerts />
                </div>

                {/* Right Column: Charts and Analytics (Placeholders for next steps) */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-gray-900 p-6 rounded-lg shadow-xl border border-gray-800">
                        <h2 className="text-xl font-semibold text-white mb-4">Risk Distribution (Last 24h)</h2>
                        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-700 text-gray-500">
                            [ChartJS / Recharts Component Goes Here]
                        </div>
                    </div>
                    
                    <div className="bg-gray-900 p-6 rounded-lg shadow-xl border border-gray-800">
                        <h2 className="text-xl font-semibold text-white mb-4">Geographical Anomaly Heatmap</h2>
                        <div className="h-64 flex items-center justify-center border-2 border-dashed border-gray-700 text-gray-500">
                            [Leaflet / Mapbox Component Goes Here]
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}