import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text } from "react-native";
import { dil } from "@/lib/sesioni";
import { useLanguage } from "@/context/language";

export function ButoniDil() {
  const [duke, setDuke] = useState(false);
  const { t } = useLanguage();

  async function dalja() {
    setDuke(true);
    try {
      await dil();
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

const styles = StyleSheet.create({
  butoni: { paddingHorizontal: 9, paddingVertical: 7, borderRadius: 10, backgroundColor: "#EEF1E8" },
  teksti: { color: "#1B4732", fontWeight: "800", fontSize: 12 },
});
