import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { useRouter } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { logout } from '@/store/slices/authSlice';
import { toggleTheme } from '@/store/slices/authSlice';
import { RootState } from '@/store/store';
import { useColorScheme } from '@/hooks/useColorScheme';
import { Colors } from '@/constants/Colors';

export default function ProfileScreen() {
    const dispatch = useDispatch();
    const router = useRouter();
    const user = useSelector((state: RootState) => state.auth.user);
    const isDarkMode = useSelector((state: RootState) => state.auth.isDarkMode);
    const favourites = useSelector((state: RootState) => state.favourites.favourites);
    const colorScheme = useColorScheme();
    const colors = Colors[colorScheme ?? 'light'];

    const handleLogout = () => {
        dispatch(logout());
        router.replace('/(auth)/login');
    };
    const handleToggleTheme = () => {
        dispatch(toggleTheme());
    };
    return (
        <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
            <View style={[styles.profileHeader, { backgroundColor: colors.card }]}>
                <View style={[styles.avatar, { backgroundColor: colors.tint }]}>
                    <Text style={styles.avatarText}>
                        {user?.name?.charAt(0).toUpperCase() || 'U'}
                    </Text>
                </View>
                <Text style={[styles.name, { color: colors.text }]}>{user?.name || 'User'}</Text>
                <Text style={[styles.email, { color: colors.tabIconDefault }]}>{user?.email || ''}</Text>
            </View>
            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Statistics</Text>
                <View style={[styles.statsContainer, { backgroundColor: colors.card }]}>
                    <View style={styles.statItem}>
                        <Feather name="heart" size={24} color={colors.tint} />
                        <Text style={[styles.statValue, { color: colors.text }]}>{favourites.length}</Text>
                        <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>Favourites</Text>
                    </View>
                    <View style={styles.statDivider} />
                    <View style={styles.statItem}>
                        <Feather name="map-pin" size={24} color={colors.tint} />
                        <Text style={[styles.statValue, { color: colors.text }]}>0</Text>
                        <Text style={[styles.statLabel, { color: colors.tabIconDefault }]}>Trips</Text>
                    </View>
                </View>
            </View>

            <View style={styles.section}>
                <Text style={[styles.sectionTitle, { color: colors.text }]}>Settings</Text>
                <View style={[styles.settingItem, { backgroundColor: colors.card }]}>
                    <View style={styles.settingLeft}>
                        <Feather name="moon" size={20} color={colors.text} />
                        <Text style={[styles.settingText, { color: colors.text }]}>Dark Mode</Text>
                    </View>
                    <Switch
                        value={isDarkMode}
                        onValueChange={handleToggleTheme}
                        trackColor={{ false: '#767577', true: colors.tint }}
                        thumbColor={isDarkMode ? '#f4f3f4' : '#f4f3f4'}
                    />
                </View>

                <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.card }]}>
                    <View style={styles.settingLeft}>
                        <Feather name="bell" size={20} color={colors.text} />
                        <Text style={[styles.settingText, { color: colors.text }]}>Notifications</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color={colors.tabIconDefault} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.card }]}>
                    <View style={styles.settingLeft}>
                        <Feather name="help-circle" size={20} color={colors.text} />
                        <Text style={[styles.settingText, { color: colors.text }]}>Help & Support</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color={colors.tabIconDefault} />
                </TouchableOpacity>

                <TouchableOpacity style={[styles.settingItem, { backgroundColor: colors.card }]}>
                    <View style={styles.settingLeft}>
                        <Feather name="info" size={20} color={colors.text} />
                        <Text style={[styles.settingText, { color: colors.text }]}>About</Text>
                    </View>
                    <Feather name="chevron-right" size={20} color={colors.tabIconDefault} />
                </TouchableOpacity>
            </View>

            <TouchableOpacity
                style={[styles.logoutButton, { backgroundColor: '#ef4444' }]}
                onPress={handleLogout}
            >
                <Feather name="log-out" size={20} color="#fff" />
                <Text style={styles.logoutText}>Logout</Text>
            </TouchableOpacity>

            <Text style={[styles.version, { color: colors.tabIconDefault }]}>Version 1.0.0</Text>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    container: {
        flex: 1,
    },
    profileHeader: {
        alignItems: 'center',
        padding: 32,
        marginBottom: 24,
    },
    avatar: {
        width: 100,
        height: 100,
        borderRadius: 50,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: 16,
    },
    avatarText: {
        fontSize: 40,
        fontWeight: 'bold',
        color: '#fff',
    },
    name: {
        fontSize: 24,
        fontWeight: 'bold',
    },
    email: {
        fontSize: 14,
        marginTop: 4,
    },
    section: {
        marginBottom: 24,
        paddingHorizontal: 20,
    },
    sectionTitle: {
        fontSize: 18,
        fontWeight: '600',
        marginBottom: 12,
    },
    statsContainer: {
        flexDirection: 'row',
        padding: 20,
        borderRadius: 12,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
        elevation: 3,
    },
    statItem: {
        flex: 1,
        alignItems: 'center',
    },
    statDivider: {
        width: 1,
        backgroundColor: '#e5e7eb',
        marginHorizontal: 16,
    },
    statValue: {
        fontSize: 24,
        fontWeight: 'bold',
        marginTop: 8,
    },
    statLabel: {
        fontSize: 12,
        marginTop: 4,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: 16,
        borderRadius: 12,
        marginBottom: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingText: {
        fontSize: 16,
        marginLeft: 12,
    },
    logoutButton: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 20,
        padding: 16,
        borderRadius: 12,
        marginTop: 16,
    },
    logoutText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
        marginLeft: 8,
    },
    version: {
        textAlign: 'center',
        fontSize: 12,
        marginTop: 24,
        marginBottom: 32,
    },
});