import { useEffect } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider } from 'react-native-paper';
import { ThemeProvider, useTheme } from '@/contexts/ThemeContext';
import { useFrameworkReady } from '@/hooks/useFrameworkReady';

function AppContent() {
  const { isDark, colors } = useTheme();

  const paperTheme = {
    colors: {
      primary: colors.primary,
      primaryContainer: colors.primaryContainer,
      secondary: colors.secondary,
      secondaryContainer: colors.secondaryContainer,
      tertiary: colors.tertiary,
      tertiaryContainer: colors.tertiaryContainer,
      surface: colors.surface,
      surfaceVariant: colors.surfaceVariant,
      background: colors.background,
      error: colors.error,
      errorContainer: colors.errorContainer,
      onPrimary: colors.onPrimary,
      onPrimaryContainer: colors.onPrimaryContainer,
      onSecondary: colors.onSecondary,
      onSecondaryContainer: colors.onSecondaryContainer,
      onTertiary: colors.onTertiary,
      onTertiaryContainer: colors.onTertiaryContainer,
      onSurface: colors.onSurface,
      onSurfaceVariant: colors.onSurfaceVariant,
      onBackground: colors.onBackground,
      onError: colors.onError,
      onErrorContainer: colors.onErrorContainer,
      outline: colors.outline,
      outlineVariant: colors.outlineVariant,
      elevation: colors.elevation,
    },
    dark: isDark,
  };

  return (
    <PaperProvider theme={paperTheme}>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="+not-found" />
      </Stack>
      <StatusBar style={isDark ? 'light' : 'dark'} />
    </PaperProvider>
  );
}

export default function RootLayout() {
  useFrameworkReady();

  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}