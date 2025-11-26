import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '@/types';

const AUTH_KEY = '@gomate_auth';
const FAVOURITES_KEY = '@gomate_favourites';

// Auth Storage
export const saveAuthData = async (user: User): Promise<void> => {
    try {
        await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(user));
    } catch (error) {
        console.error('Error saving auth data:', error);
    }
};

export const loadAuthData = async (): Promise<User | null> => {
    try {
        const data = await AsyncStorage.getItem(AUTH_KEY);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error loading auth data:', error);
        return null;
    }
};

export const clearAuthData = async (): Promise<void> => {
    try {
        await AsyncStorage.removeItem(AUTH_KEY);
        await AsyncStorage.removeItem(FAVOURITES_KEY);
    } catch (error) {
        console.error('Error clearing auth data:', error);
    }
};

// Favourites Storage
export const saveFavourites = async (favourites: string[]): Promise<void> => {
    try {
        await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
    } catch (error) {
        console.error('Error saving favourites:', error);
    }
};

export const loadFavourites = async (): Promise<string[]> => {
    try {
        const data = await AsyncStorage.getItem(FAVOURITES_KEY);
        return data ? JSON.parse(data) : [];
    } catch (error) {
        console.error('Error loading favourites:', error);
        return [];
    }
};