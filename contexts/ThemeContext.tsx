import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useColorScheme } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

type ThemeMode = 'light' | 'dark' | 'system';

interface ThemeContextType {
  themeMode: ThemeMode;
  isDark: boolean;
  setThemeMode: (mode: ThemeMode) => void;
  colors: typeof lightColors;
}

const lightColors = {
  primary: '#3B82F6',
  primaryContainer: '#E0F2FE',
  secondary: '#10B981',
  secondaryContainer: '#ECFDF5',
  tertiary: '#8B5CF6',
  tertiaryContainer: '#F3E8FF',
  surface: '#FFFFFF',
  surfaceVariant: '#F8FAFC',
  background: '#FEFEFE',
  error: '#EF4444',
  errorContainer: '#FEE2E2',
  onPrimary: '#FFFFFF',
  onPrimaryContainer: '#1E40AF',
  onSecondary: '#FFFFFF',
  onSecondaryContainer: '#047857',
  onTertiary: '#FFFFFF',
  onTertiaryContainer: '#5B21B6',
  onSurface: '#1F2937',
  onSurfaceVariant: '#6B7280',
  onBackground: '#1F2937',
  onError: '#FFFFFF',
  onErrorContainer: '#DC2626',
  outline: '#D1D5DB',
  outlineVariant: '#E5E7EB',
  elevation: {
    level0: 'transparent',
    level1: '#FFFFFF',
    level2: '#F9FAFB',
    level3: '#F3F4F6',
    level4: '#E5E7EB',
    level5: '#D1D5DB',
  },
};

const darkColors = {
  primary: '#60A5FA',
  primaryContainer: '#1E3A8A',
  secondary: '#34D399',
  secondaryContainer: '#064E3B',
  tertiary: '#A78BFA',
  tertiaryContainer: '#4C1D95',
  surface: '#1F2937',
  surfaceVariant: '#374151',
  background: '#111827',
  error: '#F87171',
  errorContainer: '#7F1D1D',
  onPrimary: '#1E3A8A',
  onPrimaryContainer: '#DBEAFE',
  onSecondary: '#064E3B',
  onSecondaryContainer: '#A7F3D0',
  onTertiary: '#4C1D95',
  onTertiaryContainer: '#DDD6FE',
  onSurface: '#F9FAFB',
  onSurfaceVariant: '#D1D5DB',
  onBackground: '#F9FAFB',
  onError: '#7F1D1D',
  onErrorContainer: '#FCA5A5',
  outline: '#6B7280',
  outlineVariant: '#4B5563',
  elevation: {
    level0: 'transparent',
    level1: '#374151',
    level2: '#4B5563',
    level3: '#6B7280',
    level4: '#9CA3AF',
    level5: '#D1D5DB',
  },
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

interface ThemeProviderProps {
  children: ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const systemColorScheme = useColorScheme();
  const [themeMode, setThemeModeState] = useState<ThemeMode>('system');

  const isDark = themeMode === 'system' 
    ? systemColorScheme === 'dark' 
    : themeMode === 'dark';

  const colors = isDark ? darkColors : lightColors;

  useEffect(() => {
    loadThemeMode();
  }, []);

  const loadThemeMode = async () => {
    try {
      const savedMode = await AsyncStorage.getItem('themeMode');
      if (savedMode && ['light', 'dark', 'system'].includes(savedMode)) {
        setThemeModeState(savedMode as ThemeMode);
      }
    } catch (error) {
      console.error('Failed to load theme mode:', error);
    }
  };

  const setThemeMode = async (mode: ThemeMode) => {
    try {
      setThemeModeState(mode);
      await AsyncStorage.setItem('themeMode', mode);
    } catch (error) {
      console.error('Failed to save theme mode:', error);
    }
  };

  return (
    <ThemeContext.Provider value={{ themeMode, isDark, setThemeMode, colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}