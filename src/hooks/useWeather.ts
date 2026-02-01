import { useState, useEffect } from 'react';
import { weatherApi } from '../services/weatherApi';
import type { WeatherData } from '../types';

export const useWeather = (city: string) => {
    const [data, setData] = useState<WeatherData | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!city) return;

        const fetchData = async () => {
            setLoading(true);
            try {
                const result = await weatherApi.getForecast(city, 3); // Get 3 days forecast for summary
                setData(result);
                setError(null);
            } catch (err) {
                setError('Failed to fetch weather data');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [city]);

    return { data, loading, error };
};
