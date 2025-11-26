import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    View,
    Text,
    ScrollView,
    TouchableOpacity,
    ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSelector, useDispatch } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { RootState } from '@/store/store';
import { addFavourite, removeFavourite } from '@/store/slices/favouritesSlice';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';
import { TransportRoute } from '@/types';

export default function DetailsScreen() {
    const { id } = useLocalSearchParams();
    const router = useRouter();
    const dispatch = useDispatch();
    const routes = useSelector((state: RootState) => state.routes.routes);
    const favourites = useSelector((state: RootState) => state.favourites.favourites);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const [route, setRoute] = useState<TransportRoute | null>(null);

    useEffect(() => {
        const foundRoute = routes.find((r) => r.id === id);
        setRoute(foundRoute || null);
    }, [id, routes]);

    const isFavourite = route ? favourites.includes(route.id) : false;

    const toggleFavourite = () => {
        if (!route) return;
        if (isFavourite) {
            dispatch(removeFavourite(route.id));
        } else {
            dispatch(addFavourite(route.id));
        }
    };

    if (!route) {
        return (
            <View style={[styles.centered, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.tint} />
            </View>
        );
    }

    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.header, { backgroundColor: colors.tint }]}>
                <View style={styles.iconContainer}>
                    <Feather name="navigation" size={48} color="#fff" />
                </View>
            </View>

            <View style={styles.content}>
                <View style={styles.titleContainer}>
                    <View style={styles.titleLeft}>
                        <Text style={[styles.title, { color: colors.text }]}>{route.name}</Text>
                        <View style={styles.statusContainer}>
                            <View
                                style={[
                                    styles.statusDot,
                                    { backgroundColor: route.status === 'Active' ? '#10b981' : '#f59e0b' },
                                ]}
                            />
                            <Text style={[styles.status, { color: colors.tabIconDefault }]}>{route.status}</Text>
                        </View>
                    </View>
                    <TouchableOpacity onPress={toggleFavourite} style={styles.favouriteButton}>
                        <Feather
                            name={isFavourite ? 'heart' : 'heart'}
                            size={28}
                            color={isFavourite ? '#ef4444' : colors.tabIconDefault}
                            fill={isFavourite ? '#ef4444' : 'transparent'}
                        />
                    </TouchableOpacity>
                </View>

                <View style={[styles.infoCard, { backgroundColor: colors.card }]}>
                    <View style={styles.infoRow}>
                        <Feather name="map-pin" size={20} color={colors.tint} />
                        <View style={styles.infoTextContainer}>
                            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>Destination</Text>
                            <Text style={[styles.infoValue, { color: colors.text }]}>{route.destination}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Feather name="clock" size={20} color={colors.tint} />
                        <View style={styles.infoTextContainer}>
                            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>Duration</Text>
                            <Text style={[styles.infoValue, { color: colors.text }]}>{route.duration}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Feather name="dollar-sign" size={20} color={colors.tint} />
                        <View style={styles.infoTextContainer}>
                            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>Price</Text>
                            <Text style={[styles.infoValue, { color: colors.text }]}>{route.price}</Text>
                        </View>
                    </View>

                    <View style={styles.divider} />

                    <View style={styles.infoRow}>
                        <Feather name={route.type === 'Bus' ? 'truck' : 'anchor'} size={20} color={colors.tint} />
                        <View style={styles.infoTextContainer}>
                            <Text style={[styles.infoLabel, { color: colors.tabIconDefault }]}>Type</Text>
                            <Text style={[styles.infoValue, { color: colors.text }]}>{route.type}</Text>
                        </View>
                    </View>
                </View>

                <View style={[styles.descriptionCard, { backgroundColor: colors.card }]}>
                    <Text style={[styles.descriptionTitle, { color: colors.text }]}>Description</Text>
                    <Text style={[styles.descriptionText, { color: colors.tabIconDefault }]}>
                        {route.description}
                    </Text>
                </View>

                <View style={[styles.scheduleCard, { backgroundColor: colors.card }]}>
                    <Text style={[styles.scheduleTitle, { color: colors.text }]}>Schedule</Text>
                    {route.schedule.map((time, index) => (
                        <View key={index} style={styles.scheduleItem}>
                            <Feather name="clock" size={16} color={colors.tint} />
                            <Text style={[styles.scheduleTime, { color: colors.text }]}>{time}</Text>
                        </View>
                    ))}
                </View>

                <TouchableOpacity style={[styles.bookButton, { backgroundColor: colors.tint }]}>
                    <Feather name="check-circle" size={20} color="#fff" />
                    <Text style={styles.bookButtonText}>Book Now</Text>
                </TouchableOpacity>
            </View>
        </ScrollView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    centered: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    header: {
        height: 200,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconContainer: {
        width: 100,
        height: 100,
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
    },
    content: {
        padding: 20,
        marginTop: -30,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 24,
    },
    titleLeft: {
        flex: 1,
    },
    title: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    statusContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
    statusDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        marginRight: 6,
    },
    status: {
        fontSize: 14,
    },
    favouriteButton: {
        padding: 8,
    },
    infoCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    infoRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    infoTextContainer: {
        marginLeft: 16,
        flex: 1,
    },
    infoLabel: {
        fontSize: 12,
        marginBottom: 4,
    },
    infoValue: {
        fontSize: 16,
        fontWeight: '600',
    },
    divider: {
        height: 1,
        backgroundColor: '#e5e7eb',
        marginVertical: 16,
    },
    descriptionCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 16,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    descriptionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    descriptionText: {
        fontSize: 14,
        lineHeight: 22,
    },
    scheduleCard: {
        borderRadius: 16,
        padding: 20,
        marginBottom: 24,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    scheduleTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 16,
    },
    scheduleItem: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingVertical: 8,
    },
    scheduleTime: {
        fontSize: 16,
        marginLeft: 12,
    },
    bookButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 18,
        borderRadius: 12,
        marginBottom: 32,
    },
    bookButtonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
        marginLeft: 8,
    },
});