import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface UiState {
    unit: 'celsius' | 'fahrenheit';
    darkMode: boolean;
}

const initialState: UiState = {
    unit: 'celsius',
    darkMode: false,
};

const uiSlice = createSlice({
    name: 'ui',
    initialState,
    reducers: {
        toggleUnit(state) {
            state.unit = state.unit === 'celsius' ? 'fahrenheit' : 'celsius';
        },
        setDarkMode(state, action: PayloadAction<boolean>) {
            state.darkMode = action.payload;
        },
    },
});

export const { toggleUnit, setDarkMode } = uiSlice.actions;
export default uiSlice.reducer;
