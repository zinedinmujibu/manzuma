import { DarkTheme, DefaultTheme, ThemeProvider } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useColorScheme } from "react-native";

import { AnimatedSplashOverlay } from "@/components/animated-icon";
import AppTabs from "@/components/app-tabs";
import { LanguageProvider } from "@/context/language-context";
import { PlaybackProvider } from "@/context/playback-context";

SplashScreen.preventAutoHideAsync();

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <LanguageProvider>
        <PlaybackProvider>
          <AnimatedSplashOverlay />
          <AppTabs />
        </PlaybackProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
