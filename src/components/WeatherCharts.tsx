import React from 'react';
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Legend
} from 'recharts';
import type { ForecastDay } from '../types';
import { useAppSelector } from '../store/hooks';

interface WeatherChartsProps {
    forecastDays: ForecastDay[];
}

export const WeatherCharts: React.FC<WeatherChartsProps> = ({ forecastDays }) => {
    const unit = useAppSelector((state) => state.ui.unit);

    const data = forecastDays.map(day => ({
        name: new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' }),
        tempMax: unit === 'celsius' ? day.day.maxtemp_c : day.day.maxtemp_f,
        tempMin: unit === 'celsius' ? day.day.mintemp_c : day.day.mintemp_f,
        precip: unit === 'celsius' ? day.day.totalprecip_mm : day.day.totalprecip_in,
        wind: unit === 'celsius' ? day.day.maxwind_kph : day.day.maxwind_mph,
    }));

    const tempUnit = unit === 'celsius' ? '°C' : '°F';
    const precipUnit = unit === 'celsius' ? 'mm' : 'in';
    const windUnit = unit === 'celsius' ? 'kph' : 'mph';

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Temperature Trend</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis unit={tempUnit} stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend />
                            <Line type="monotone" dataKey="tempMax" name="Max Temp" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            <Line type="monotone" dataKey="tempMin" name="Min Temp" stroke="#94a3b8" strokeWidth={2} dot={{ r: 4 }} />
                        </LineChart>
                    </ResponsiveContainer>
                </div>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
                <h3 className="text-lg font-bold text-slate-800 mb-4">Precipitation & Wind</h3>
                <div className="h-64">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={data}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                            <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis yAxisId="left" unit={precipUnit} orientation="left" stroke="#8b5cf6" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis yAxisId="right" unit={windUnit} orientation="right" stroke="#10b981" fontSize={12} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                            />
                            <Legend />
                            <Bar yAxisId="left" dataKey="precip" name="Precipitation" fill="#8b5cf6" radius={[4, 4, 0, 0]} barSize={20} />
                            <Bar yAxisId="right" dataKey="wind" name="Wind Speed" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>
        </div>
    );
};

export default WeatherCharts;
