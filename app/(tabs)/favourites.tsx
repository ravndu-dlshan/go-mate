import React from 'react';
import { StyleSheet, FlatList, View, Text } from 'react-native';
import { useSelector } from 'react-redux';
import { Feather } from '@expo/vector-icons';
import { RootState } from '@/store/store';
import RouteCard from '@/components/RouteCard';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function FavouritesScreen() {
    const favourites = useSelector((state: RootState) => state.favourites.favourites);
    const routes = useSelector((state: RootState) => state.routes.routes);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const favouriteRoutes = routes.filter((route) => favourites.includes(route.id));

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <FlatList
                data={favouriteRoutes}
                keyExtractor={(item) => item.id}
                renderItem={({ item }) => <RouteCard route={item} />}
                contentContainerStyle={styles.list}
                ListEmptyComponent={
                    <View style={styles.emptyContainer}>
                        <Feather name="heart" size={64} color={colors.tabIconDefault} />
                        <Text style={[styles.emptyTitle, { color: colors.text }]}>No Favourites Yet</Text>
                        <Text style={[styles.emptyText, { color: colors.tabIconDefault }]}>
                            Start adding routes to your favourites!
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
    list: {
        padding: 20,
    },
    emptyContainer: {
        alignItems: 'center',
        justifyContent: 'center',
        paddingVertical: 100,
    },
    emptyTitle: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 24,
    },
    emptyText: {
        fontSize: 16,
        marginTop: 8,
        textAlign: 'center',
    },
});