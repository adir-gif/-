import React, { useEffect, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { Stack } from 'expo-router';
import 'react-native-reanimated';
import '@/i18n'; // initialise i18next before anything renders text
import { useAppStore } from '@/store/appStore';
import { ThemeProvider, useTheme } from '@/theme/ThemeProvider';
import { DirectionProvider } from '@/i18n/DirectionProvider';
import { ErrorBoundary } from '@/components/states';

/** Holds rendering until persisted data has hydrated from storage. */
function HydrationGate({ children }: { children: React.ReactNode }) {
  const hydrate = useAppStore((s) => s.hydrate);
  const hydrated = useAppStore((s) => s.hydrated);
  const theme = useTheme();
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (!started) {
      setStarted(true);
      void hydrate();
    }
  }, [started, hydrate]);

  if (!hydrated) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.colors.bg }}>
        <ActivityIndicator color={theme.colors.accent} />
      </View>
    );
  }
  return <>{children}</>;
}

function ThemedStatusBar() {
  const theme = useTheme();
  return <StatusBar style={theme.mode === 'dark' ? 'light' : 'dark'} />;
}

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider>
          <DirectionProvider>
            <ErrorBoundary>
              <ThemedStatusBar />
              <HydrationGate>
                <Stack screenOptions={{ headerShown: false, animation: 'fade' }}>
                  <Stack.Screen name="index" />
                  <Stack.Screen name="(onboarding)" />
                  <Stack.Screen name="(tabs)" />
                  <Stack.Screen name="habit/new" options={{ presentation: 'modal' }} />
                  <Stack.Screen name="habit/[id]" options={{ presentation: 'modal' }} />
                  <Stack.Screen name="reflection/weekly" options={{ presentation: 'modal' }} />
                  <Stack.Screen name="inspiration/[id]" options={{ presentation: 'modal' }} />
                </Stack>
              </HydrationGate>
            </ErrorBoundary>
          </DirectionProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
