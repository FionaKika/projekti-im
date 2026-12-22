import { ProductsProvider } from "@/context/products";
import { SavedProductsProvider } from "@/context/saved-products";
import { LanguageProvider } from "@/context/language";
import { ThemeProvider, useTheme } from "@/context/theme";
import { SesioniProvider, useSesioni } from "@/lib/sesioni";
import { SplashScreen, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useMemo } from "react";
import { StyleSheet } from "react-native";
import { StatusBar } from "expo-status-bar";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SesioniProvider>
      <LanguageProvider>
        <ThemeProvider>
          <ProductsProvider>
            <SavedProductsProvider>
              <Harta />
            </SavedProductsProvider>
          </ProductsProvider>
        </ThemeProvider>
      </LanguageProvider>
    </SesioniProvider>
  );
}

function Harta() {
  const { perdoruesi, dukeLexuar } = useSesioni();
  const { palette, theme } = useTheme();
  const styles = useMemo(() => StyleSheet.create({ root: { flex: 1, backgroundColor: palette.canvas } }), [palette]);

  if (!dukeLexuar) void SplashScreen.hideAsync();

  if (dukeLexuar) return null;

  return (
    <>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <SafeAreaView style={styles.root} edges={["top"]}>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: palette.canvas } }}>
          <Stack.Screen name="index" />
          <Stack.Screen name="privacy" />
          <Stack.Screen name="reset-password" />
          <Stack.Protected guard={perdoruesi !== null}>
            <Stack.Screen name="(tabs)" />
            <Stack.Screen name="product/[id]" options={{ presentation: "card" }} />
            <Stack.Screen name="report/[id]" options={{ presentation: "modal" }} />
          </Stack.Protected>
          <Stack.Protected guard={perdoruesi === null}>
            <Stack.Screen name="hyrja" />
          </Stack.Protected>
        </Stack>
      </SafeAreaView>
    </>
  );
}
