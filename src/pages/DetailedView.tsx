import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppSelector, useAppDispatch } from '../store/hooks';
import { addFavorite, removeFavorite } from '../store/weatherSlice';
import WeatherCharts from '../components/WeatherCharts';
import { ArrowLeft, Star, StarOff, Calendar, Droplets, Wind, Gauge, Sun } from 'lucide-react';
import { weatherApi } from '../services/weatherApi';
import type { WeatherData, ForecastDay } from '../types';

const DetailedView: React.FC = () => {
    const { city } = useParams<{ city: string }>();
    const navigate = useNavigate();
    const dispatch = useAppDispatch();

    // Local state for extended forecast fetch
    const [fullData, setFullData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState(true);

    const favorites = useAppSelector(state => state.weather.favorites);
    const isFavorite = favorites.includes(decodeURIComponent(city || ''));

    const unit = useAppSelector(state => state.ui.unit);
    const tempUnit = unit === 'celsius' ? '°C' : '°F';

    useEffect(() => {
        if (!city) return;
        const fetchFullData = async () => {
            setLoading(true);
            try {
                // Fetch 7 days forecast specifically for this view
                const data = await weatherApi.getForecast(city, 7);
                setFullData(data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchFullData();
    }, [city]);

    if (loading) return <div className="flex h-screen items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div></div>;
    if (!fullData) return <div className="text-center p-10">City not found</div>;

    const { current, location, forecast } = fullData;
    const currentTemp = unit === 'celsius' ? current.temp_c : current.temp_f;
    const feelsLike = unit === 'celsius' ? current.feelslike_c : current.feelslike_f;

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex items-center gap-4">
                    <button onClick={() => navigate(-1)} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                        <ArrowLeft size={24} />
                    </button>
                    <div>
                        <h1 className="text-3xl font-bold text-slate-900">{location.name}</h1>
                        <p className="text-slate-500">{location.region}, {location.country}</p>
                    </div>
                </div>

                <button
                    onClick={() => isFavorite ? dispatch(removeFavorite(decodeURIComponent(city!))) : dispatch(addFavorite(decodeURIComponent(city!)))}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${isFavorite ? 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                >
                    {isFavorite ? <><StarOff size={18} /> Remove Favorite</> : <><Star size={18} /> Add Favorite</>}
                </button>
            </div>

            {/* Current Stats Hero */}
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-8 text-white shadow-lg shadow-blue-200">
                <div className="flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="text-center md:text-left">
                        <div className="text-sm opacity-90 mb-1">{new Date(location.localtime).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
                        <div className="flex items-center gap-4 justify-center md:justify-start">
                            <img src={current.condition.icon} alt={current.condition.text} className="w-20 h-20" />
                            <div>
                                <div className="text-6xl font-bold">{Math.round(currentTemp)}{tempUnit}</div>
                                <div className="text-xl opacity-90">{current.condition.text}</div>
                            </div>
                        </div>
                        <div className="mt-4 text-sm opacity-80">Feels like {Math.round(feelsLike)}{tempUnit}</div>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-white/10 p-6 rounded-xl backdrop-blur-sm">
                        <div className="flex items-center gap-3">
                            <Droplets className="opacity-70" />
                            <div>
                                <div className="text-xs opacity-70">Humidity</div>
                                <div className="font-semibold text-lg">{current.humidity}%</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Wind className="opacity-70" />
                            <div>
                                <div className="text-xs opacity-70">Wind</div>
                                <div className="font-semibold text-lg">{current.wind_kph} km/h</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Gauge className="opacity-70" />
                            <div>
                                <div className="text-xs opacity-70">Pressure</div>
                                <div className="font-semibold text-lg">{current.pressure_mb} mb</div>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Sun className="opacity-70" />
                            <div>
                                <div className="text-xs opacity-70">UV Index</div>
                                <div className="font-semibold text-lg">{current.uv}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Charts */}
            {forecast && <WeatherCharts forecastDays={forecast.forecastday} />}

            {/* 7-Day Forecast Grid */}
            <div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 flex items-center gap-2">
                    <Calendar size={20} className="text-blue-500" /> 7-Day Forecast
                </h3>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-3 sm:gap-4">
                    {forecast?.forecastday.map((day: ForecastDay) => (
                        <div key={day.date} className="bg-white p-4 rounded-xl border border-slate-100 text-center hover:shadow-md transition-shadow">
                            <div className="text-sm font-medium text-slate-500 mb-2">
                                {new Date(day.date).toLocaleDateString(undefined, { weekday: 'short' })}
                            </div>
                            <img src={day.day.condition.icon} alt={day.day.condition.text} className="w-10 h-10 mx-auto mb-2" />
                            <div className="text-lg font-bold text-slate-800">
                                {Math.round(unit === 'celsius' ? day.day.maxtemp_c : day.day.maxtemp_f)}°
                            </div>
                            <div className="text-sm text-slate-400">
                                {Math.round(unit === 'celsius' ? day.day.mintemp_c : day.day.mintemp_f)}°
                            </div>
                            <div className="mt-2 text-xs text-blue-500 font-medium">
                                {day.day.totalprecip_mm > 0 ? `${day.day.totalprecip_mm}mm rain` : ''}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DetailedView;
