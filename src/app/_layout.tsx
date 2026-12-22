import { ProductsProvider } from "@/context/products";
import { SavedProductsProvider } from "@/context/saved-products";
import { LanguageProvider } from "@/context/language";
import { SesioniProvider, useSesioni } from "@/lib/sesioni";
import { SplashScreen, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SesioniProvider>
      <LanguageProvider>
        <ProductsProvider>
          <SavedProductsProvider>
            <Harta />
          </SavedProductsProvider>
        </ProductsProvider>
      </LanguageProvider>
    </SesioniProvider>
  );
}

function Harta() {
  const { perdoruesi, dukeLexuar } = useSesioni();

  if (!dukeLexuar) void SplashScreen.hideAsync();

  if (dukeLexuar) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7F2" }} edges={["top"]}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F6F7F2" } }}>
        <Stack.Screen name="privacy" />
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
  );
}
