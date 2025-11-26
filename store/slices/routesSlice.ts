import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TransportRoute } from '@/types';

interface RoutesState {
    routes: TransportRoute[];
}

const initialState: RoutesState = {
    routes: [],
};

const routesSlice = createSlice({
    name: 'routes',
    initialState,
    reducers: {
        setRoutes: (state, action: PayloadAction<TransportRoute[]>) => {
            state.routes = action.payload;
        },
    },
});

export const { setRoutes } = routesSlice.actions;
export default routesSlice.reducer;