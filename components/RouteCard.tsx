import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { RootState } from '@/store/store';
import { addFavourite, removeFavourite } from '@/store/slices/favouritesSlice';
import { TransportRoute } from '@/types';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

interface RouteCardProps {
    route: TransportRoute;
}

export default function RouteCard({ route }: RouteCardProps) {
    const router = useRouter();
    const dispatch = useDispatch();
    const favourites = useSelector((state: RootState) => state.favourites.favourites);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const isFavourite = favourites.includes(route.id);

    const handlePress = () => {
        router.push(`/details/${route.id}`);
    };

    const toggleFavourite = (e: any) => {
        e.stopPropagation();
        if (isFavourite) {
            dispatch(removeFavourite(route.id));
        } else {
            dispatch(addFavourite(route.id));
        }
    };

    return (
        <TouchableOpacity
            style={[styles.card, { backgroundColor: colors.card }]}
            onPress={handlePress}
            activeOpacity={0.7}
        >
            <View style={[styles.iconContainer, { backgroundColor: colors.tint }]}>
                <Feather name="navigation" size={24} color="#fff" />
            </View>

            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
                        {route.name}
                    </Text>
                    <TouchableOpacity onPress={toggleFavourite} style={styles.favouriteButton}>
                        <Feather
                            name="heart"
                            size={20}
                            color={isFavourite ? '#ef4444' : colors.tabIconDefault}
                            fill={isFavourite ? '#ef4444' : 'transparent'}
                        />
                    </TouchableOpacity>
                </View>

                <View style={styles.info}>
                    <Feather name="map-pin" size={14} color={colors.tabIconDefault} />
                    <Text style={[styles.destination, { color: colors.tabIconDefault }]} numberOfLines={1}>
                        {route.destination}
                    </Text>
                </View>

                <View style={styles.footer}>
                    <View
                        style={[
                            styles.statusBadge,
                            {
                                backgroundColor:
                                    route.status === 'Active' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(245, 158, 11, 0.1)',
                            },
                        ]}
                    >
                        <Text
                            style={[
                                styles.statusText,
                                { color: route.status === 'Active' ? '#10b981' : '#f59e0b' },
                            ]}
                        >
                            {route.status}
                        </Text>
                    </View>

                    <View style={styles.details}>
                        <View style={styles.detailItem}>
                            <Feather name="clock" size={12} color={colors.tabIconDefault} />
                            <Text style={[styles.detailText, { color: colors.tabIconDefault }]}>
                                {route.duration}
                            </Text>
                        </View>
                        <View style={styles.detailItem}>
                            <Feather name="dollar-sign" size={12} color={colors.tabIconDefault} />
                            <Text style={[styles.detailText, { color: colors.tabIconDefault }]}>
                                {route.price}
                            </Text>
                        </View>
                    </View>
                </View>
            </View>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    card: {
        flexDirection: 'row',
        borderRadius: 16,
        padding: 16,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    iconContainer: {
        width: 60,
        height: 60,
        borderRadius: 12,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 16,
    },
    content: {
        flex: 1,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 8,
    },
    title: {
        fontSize: 18,
        fontWeight: '600',
        flex: 1,
        marginRight: 8,
    },
    favouriteButton: {
        padding: 4,
    },
    info: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 12,
    },
    destination: {
        fontSize: 14,
        marginLeft: 6,
        flex: 1,
    },
    footer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    statusBadge: {
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 12,
    },
    statusText: {
        fontSize: 12,
        fontWeight: '600',
    },
    details: {
        flexDirection: 'row',
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginLeft: 12,
    },
    detailText: {
        fontSize: 12,
        marginLeft: 4,
    },
});