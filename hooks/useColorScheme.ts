import type { RootState } from '@/store/store';
import { useEffect, useState } from 'react';
import { useColorScheme as useNativeColorScheme } from 'react-native';
import { useSelector } from 'react-redux';

type ColorScheme = 'light' | 'dark';

export function useColorScheme(): ColorScheme {
    const native = useNativeColorScheme();
    const isDarkMode = useSelector((state: RootState) => state.auth?.isDarkMode);
    const [scheme, setScheme] = useState<ColorScheme>('light');

    useEffect(() => {
        // Priority: explicit user toggle (Redux) -> native (mobile) -> prefers-color-scheme (web)
        if (typeof isDarkMode === 'boolean') {
            setScheme(isDarkMode ? 'dark' : 'light');
            return;
        }

        if (typeof window !== 'undefined') {
            // Web fallback
            const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
            setScheme(isDark ? 'dark' : 'light');
        } else if (native) {
            // Mobile - use native value
            setScheme(native as ColorScheme);
        }
    }, [isDarkMode, native]);

    return scheme;
}