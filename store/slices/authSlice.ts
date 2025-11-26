import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User } from '@/types';
import { saveAuthData, clearAuthData } from '@/services/storage';

interface AuthState {
    user: User | null;
    isAuthenticated: boolean;
    isDarkMode: boolean;
}

const initialState: AuthState = {
    user: null,
    isAuthenticated: false,
    isDarkMode: false,
};

const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        setUser: (state, action: PayloadAction<User>) => {
            state.user = action.payload;
            state.isAuthenticated = true;
            saveAuthData(action.payload);
        },
        logout: (state) => {
            state.user = null;
            state.isAuthenticated = false;
            clearAuthData();
        },
        toggleTheme: (state) => {
            state.isDarkMode = !state.isDarkMode;
        },
    },
});

export const { setUser, logout, toggleTheme } = authSlice.actions;
export default authSlice.reducer;