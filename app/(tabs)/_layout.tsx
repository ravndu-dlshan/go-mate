import React, { useEffect } from 'react';
import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { useDispatch } from 'react-redux';
import { setFavourites } from '@/store/slices/favouritesSlice';
import { loadFavourites } from '@/services/storage';

export default function TabLayout() {
    const colorScheme = useColorScheme();
    const dispatch = useDispatch();

    useEffect(() => {
        // Load favourites on mount
        loadFavourites().then((favs) => {
            dispatch(setFavourites(favs));
        });
    }, []);

    return (
        <Tabs
            screenOptions={{
                tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
                headerShown: true,
                tabBarStyle: {
                    backgroundColor: Colors[colorScheme ?? 'light'].card,
                },
            }}
        >
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Routes',
                    tabBarIcon: ({ color }) => <Feather name="navigation" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="favourites"
                options={{
                    title: 'Favourites',
                    tabBarIcon: ({ color }) => <Feather name="heart" size={24} color={color} />,
                }}
            />
            <Tabs.Screen
                name="profile"
                options={{
                    title: 'Profile',
                    tabBarIcon: ({ color }) => <Feather name="user" size={24} color={color} />,
                }}
            />
        </Tabs>
    );
}