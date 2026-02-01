import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface WeatherState {
    currentWeather: any | null;
    forecast: any | null;
    history: any | null;
    favorites: string[];
    loading: boolean;
    error: string | null;
}

const initialState: WeatherState = {
    currentWeather: null,
    forecast: null,
    history: null,
    favorites: JSON.parse(localStorage.getItem('weather_favorites') || '[]'),
    loading: false,
    error: null,
};

const weatherSlice = createSlice({
    name: 'weather',
    initialState,
    reducers: {
        setLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        setError(state, action: PayloadAction<string | null>) {
            state.error = action.payload;
        },
        setCurrentWeather(state, action: PayloadAction<any>) {
            state.currentWeather = action.payload;
        },
        setForecast(state, action: PayloadAction<any>) {
            state.forecast = action.payload;
        },
        addFavorite(state, action: PayloadAction<string>) {
            if (!state.favorites.includes(action.payload)) {
                state.favorites.push(action.payload);
                localStorage.setItem('weather_favorites', JSON.stringify(state.favorites));
            }
        },
        removeFavorite(state, action: PayloadAction<string>) {
            state.favorites = state.favorites.filter(city => city !== action.payload);
            localStorage.setItem('weather_favorites', JSON.stringify(state.favorites));
        },
    },
});

export const { setLoading, setError, setCurrentWeather, setForecast, addFavorite, removeFavorite } = weatherSlice.actions;
export default weatherSlice.reducer;
