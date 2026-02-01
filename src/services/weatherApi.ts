import axios from 'axios';

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY || 'a640cf1d0b7644c98e8131039260102';
const BASE_URL = 'https://api.weatherapi.com/v1';

const apiClient = axios.create({
    baseURL: BASE_URL,
    params: {
        key: API_KEY,
    },
});

export const weatherApi = {
    searchCity: async (query: string) => {
        const response = await apiClient.get('/search.json', { params: { q: query } });
        return response.data;
    },
    getCurrentWeather: async (city: string) => {
        const response = await apiClient.get('/current.json', { params: { q: city } });
        return response.data;
    },
    getForecast: async (city: string, days: number = 7) => {
        const response = await apiClient.get('/forecast.json', { params: { q: city, days } });
        return response.data;
    },
    getHistory: async (city: string, dt: string) => {
        const response = await apiClient.get('/history.json', { params: { q: city, dt } });
        return response.data;
    }
};
