import React, { useEffect, useState } from 'react';
import {
    StyleSheet,
    FlatList,
    View,
    Text,
    ActivityIndicator,
    RefreshControl,
    TextInput,
    TouchableOpacity,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { RootState } from '@/store/store';
import { setRoutes } from '@/store/slices/routesSlice';
import { fetchTransportRoutes } from '@/services/api';
import RouteCard from '@/components/RouteCard';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const dispatch = useDispatch();
    const routes = useSelector((state: RootState) => state.routes.routes);
    const user = useSelector((state: RootState) => state.auth.user);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const loadRoutes = async () => {
        try {
            const data = await fetchTransportRoutes();
            dispatch(setRoutes(data));
        } catch (error) {
            console.error('Error loading routes:', error);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        loadRoutes();
    }, []);

    const onRefresh = () => {
        setRefreshing(true);
        loadRoutes();
    };

    const filteredRoutes = routes.filter(
        (route) =>
            route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            route.destination.toLowerCase().includes(searchQuery.toLowerCase())
    );

    if (loading) {
        return (
            <View style={[styles.centered, { backgroundColor: colors.background }]}>
                <ActivityIndicator size="large" color={colors.tint} />
            </View>
        );
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={styles.header}>
                <Text style={[styles.greeting, { color: colors.text }]}>
                    Welcome, {user?.name || 'Traveler'}!
                </Text>
                <Text style={[styles.subGreeting, { color: colors.tabIconDefault }]}>
                    Find your perfect route
                </Text>
            </View>

            <View style={[styles.searchContainer, { backgroundColor: colors.card }]}>
                <Feather name="search" size={20} color={colors.tabIconDefault} style={styles.searchIcon} />
                <TextInput
                    style={[styles.searchInput, { color: colors.text }]}
                    placeholder="Search routes or destinations..."
                    placeholderTextColor={colors.tabIconDefault}
                    value={searchQuery}
                    onChangeText={setSearchQuery}
                />
                {searchQuery ? (
                    <TouchableOpacity onPress={() => setSearchQuery('')}>
                        <Feather name="x" size={20} color={colors.tabIconDefault} />
                    </TouchableOpacity>
                ) : null}
            </View>

            <FlatList
                data={filteredRoutes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <RouteCard route={item} />}
                contentContainerStyle={styles.list}
                refreshControl={
                    <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor={colors.tint} />
                }
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Feather name="search" size={48} color={colors.tabIconDefault} />
                        <Text style={[styles.emptyText, { color: colors.tabIconDefault }]}>
                            No routes found
                        </Text>
                    </View>
                }
            />
        </View>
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
        padding: 20,
        paddingTop: 8,
    },
    greeting: {
        fontSize: 28,
        fontWeight: 'bold',
    },
    subGreeting: {
        fontSize: 16,
        marginTop: 4,
    },
    searchContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginHorizontal: 20,
        marginBottom: 16,
        paddingHorizontal: 16,
        paddingVertical: 12,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    searchIcon: {
        marginRight: 8,
    },
    searchInput: {
        flex: 1,
        fontSize: 16,
    },
    list: {
        padding: 20,
        paddingTop: 0,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 60,
    },
    emptyText: {
        fontSize: 16,
        marginTop: 16,
    },
});