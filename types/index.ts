export interface User {
    id: string;
    name: string;
    email: string;
}

export interface TransportRoute {
    id: string;
    name: string;
    destination: string;
    duration: string;
    price: string;
    status: 'Active' | 'Upcoming' | 'Delayed';
    type: 'Train' | 'Bus' | 'Ferry';
    description: string;
    schedule: string[];
}