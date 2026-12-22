import { useMemo, useState } from "react";
import { Alert, Pressable, StyleSheet, Text } from "react-native";
import { router } from "expo-router";
import { dil } from "@/lib/sesioni";
import { useLanguage } from "@/context/language";
import { useTheme } from "@/context/theme";
import { type Palette } from "@/design/tokens";

export function ButoniDil() {
  const [duke, setDuke] = useState(false);
  const { t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  async function dalja() {
    setDuke(true);
    try {
      await dil();
      router.replace("/hyrja");
    } catch (e) {
      Alert.alert(t("Dalja nuk u krye", "Could not sign out"), (e as Error).message);
    } finally {
      setDuke(false);
    }
  }

  return (
    <Pressable onPress={() => void dalja()} disabled={duke} accessibilityRole="button" hitSlop={8} style={styles.butoni}>
      <Text style={styles.teksti}>{duke ? "…" : t("Dil", "Sign out")}</Text>
    </Pressable>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  butoni: { paddingHorizontal: 9, paddingVertical: 7, borderRadius: 10, backgroundColor: palette.soft },
  teksti: { color: palette.forest, fontWeight: "800", fontSize: 12 },
}); }
