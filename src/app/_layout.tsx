import { ProductsProvider } from "@/context/products";
import { SavedProductsProvider } from "@/context/saved-products";
import { SesioniProvider, useSesioni } from "@/lib/sesioni";
import { SplashScreen, Stack } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

void SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  return (
    <SesioniProvider>
      <ProductsProvider>
        <SavedProductsProvider>
          <Harta />
        </SavedProductsProvider>
      </ProductsProvider>
    </SesioniProvider>
  );
}

function Harta() {
  const { dukeLexuar } = useSesioni();

  if (!dukeLexuar) void SplashScreen.hideAsync();

  if (dukeLexuar) return null;

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#F6F7F2" }} edges={["top"]}>
      <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: "#F6F7F2" } }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="product/[id]" options={{ presentation: "card" }} />
        <Stack.Screen name="report/[id]" options={{ presentation: "modal" }} />
        <Stack.Screen name="hyrja" options={{ presentation: "modal" }} />
      </Stack>
    </SafeAreaView>
  );
}
