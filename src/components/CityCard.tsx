import React from 'react';
import { useWeather } from '../hooks/useWeather';
import { useAppSelector } from '../store/hooks';
import { Loader2, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CityCardProps {
    city: string;
    onRemove?: () => void;
}

const CityCard: React.FC<CityCardProps> = ({ city, onRemove }) => {
    const { data, loading, error } = useWeather(city);
    const unit = useAppSelector((state) => state.ui.unit);
    const navigate = useNavigate();

    if (loading) return <div className="p-6 bg-white rounded-xl shadow-sm animate-pulse h-40 flex items-center justify-center"><Loader2 className="animate-spin text-blue-500" /></div>;
    if (error) return <div className="p-6 bg-red-50 rounded-xl shadow-sm border border-red-100"><p className="text-red-500">Error loading {city}</p></div>;
    if (!data) return null;

    const temp = unit === 'celsius' ? data.current.temp_c : data.current.temp_f;
    const unitSymbol = unit === 'celsius' ? '°C' : '°F';

    return (
        <div
            onClick={() => navigate(`/details/${encodeURIComponent(city)}`)}
            className="group relative p-6 bg-white rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer border border-slate-100 overflow-hidden hover:-translate-y-1"
        >
            <div className="absolute inset-0 bg-gradient-to-br from-blue-50/50 to-purple-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                <div className="absolute top-0 right-0 -mt-2 -mr-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                        onClick={(e) => { e.stopPropagation(); onRemove && onRemove(); }}
                        className="p-1 hover:bg-red-50 rounded-full text-slate-400 hover:text-red-500 transition-colors"
                    >
                        <X size={16} />
                    </button>
                </div>

                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="text-xl font-bold text-slate-800">{data.location.name}</h3>
                        <p className="text-sm text-slate-500">{data.location.country}</p>
                    </div>
                    <img src={data.current.condition.icon} alt={data.current.condition.text} className="w-12 h-12" />
                </div>

                <div className="mt-4 flex items-end gap-2">
                    <span className="text-4xl font-bold text-blue-600">{Math.round(temp)}{unitSymbol}</span>
                    <span className="text-slate-600 mb-1">{data.current.condition.text}</span>
                </div>

                <div className="mt-4 flex gap-4 text-sm text-slate-500">
                    <div>
                        <span className="block text-xs uppercase tracking-wider">Humidity</span>
                        <span className="font-semibold">{data.current.humidity}%</span>
                    </div>
                    <div>
                        <span className="block text-xs uppercase tracking-wider">Wind</span>
                        <span className="font-semibold">{Math.round(data.current.wind_kph)} km/h</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CityCard;
