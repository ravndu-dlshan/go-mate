import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { saveFavourites } from '@/services/storage';

interface FavouritesState {
    favourites: string[];
    isLoaded: boolean;
}

const initialState: FavouritesState = {
    favourites: [],
    isLoaded: false,
};

const favouritesSlice = createSlice({
    name: 'favourites',
    initialState,
    reducers: {
        setFavourites: (state, action: PayloadAction<string[]>) => {
            state.favourites = action.payload;
            state.isLoaded = true;
        },
        addFavourite: (state, action: PayloadAction<string>) => {
            if (!state.favourites.includes(action.payload)) {
                state.favourites.push(action.payload);
                saveFavourites(state.favourites);
            }
        },
        removeFavourite: (state, action: PayloadAction<string>) => {
            state.favourites = state.favourites.filter((id) => id !== action.payload);
            saveFavourites(state.favourites);
        },
    },
});

export const { setFavourites, addFavourite, removeFavourite } = favouritesSlice.actions;
export default favouritesSlice.reducer;