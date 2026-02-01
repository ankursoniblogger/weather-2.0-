import React from 'react';
import { Outlet } from 'react-router-dom';
import { CloudSun } from 'lucide-react';
import UnitToggle from './UnitToggle';
import { Link } from 'react-router-dom';

const Layout: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200">
            <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 shadow-sm">
                <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors">
                        <CloudSun size={32} />
                        <span className="text-xl font-bold tracking-tight">WeatherAnalytics</span>
                    </Link>

                    <div className="flex items-center gap-6">
                        <div className="hidden md:flex items-center gap-2 text-sm text-slate-500 font-medium">
                            <span>Display Units:</span>
                            <UnitToggle />
                        </div>
                    </div>
                </div>
            </nav>

            <main className="container mx-auto px-4 py-8">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
