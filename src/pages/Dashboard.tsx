import React from 'react';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { addFavorite, removeFavorite } from '../store/weatherSlice';
import SearchBar from '../components/SearchBar';
import CityCard from '../components/CityCard';
import { PlusCircle } from 'lucide-react';

const Dashboard: React.FC = () => {
    const dispatch = useAppDispatch();
    const favorites = useAppSelector((state) => state.weather.favorites);

    const handleAddCity = (city: string) => {
        dispatch(addFavorite(city));
    };

    const handleRemoveCity = (city: string) => {
        dispatch(removeFavorite(city));
    };

    return (
        <div className="space-y-8">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
                    <p className="text-slate-500">Overview of your favorite locations</p>
                </div>
                <SearchBar onSelect={handleAddCity} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favorites.map((city) => (
                    <CityCard
                        key={city}
                        city={city}
                        onRemove={() => handleRemoveCity(city)}
                    />
                ))}

                {favorites.length === 0 && (
                    <div className="col-span-full py-16 flex flex-col items-center justify-center text-slate-400 border-2 border-dashed border-slate-200 rounded-2xl bg-slate-50/50">
                        <PlusCircle size={48} className="mb-4 opacity-50" />
                        <p className="text-lg font-medium">No cities added yet.</p>
                        <p className="text-sm">Search for a city to pin it here.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
