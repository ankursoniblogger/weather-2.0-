import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

interface AuthState {
    user: any | null;
    loading: boolean;
}

const initialState: AuthState = {
    user: null,
    loading: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser(state, action: PayloadAction<any>) {
            state.user = action.payload;
        },
        setAuthLoading(state, action: PayloadAction<boolean>) {
            state.loading = action.payload;
        },
        logout(state) {
            state.user = null;
        },
    },
});

export const { setUser, setAuthLoading, logout } = authSlice.actions;
export default authSlice.reducer;
