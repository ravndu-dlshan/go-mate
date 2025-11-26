import { TransportRoute, User } from '@/types';
import { mockRoutes } from '@/constants/mockData';

// Simulated API delay
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export const loginUser = async (email: string, password: string): Promise<{ user: User }> => {
    await delay(1000);

    // Simulate authentication with dummyjson.com structure
    return {
        user: {
            id: '1',
            name: email.split('@')[0],
            email: email,
        },
    };
};

export const registerUser = async (
    name: string,
    email: string,
    password: string
): Promise<{ user: User }> => {
    await delay(1000);

    return {
        user: {
            id: Date.now().toString(),
            name: name,
            email: email,
        },
    };
};

export const fetchTransportRoutes = async (): Promise<TransportRoute[]> => {
    await delay(800);
    return mockRoutes;
};