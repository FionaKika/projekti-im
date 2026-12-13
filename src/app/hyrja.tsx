import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";
import { router } from "expo-router";
import { hyr, krijoLlogari } from "@/lib/sesioni";

export default function Hyrja() {
  const [email, setEmail] = useState("");
  const [fjalekalimi, setFjalekalimi] = useState("");
  const [mesazhi, setMesazhi] = useState<{ tekst: string; gabim: boolean } | null>(null);
  const [duke, setDuke] = useState(false);

  async function vepro(cili: "hyr" | "krijo") {
    if (!email.trim() || !fjalekalimi) {
      setMesazhi({ tekst: "Shkruani email-in dhe fjalëkalimin.", gabim: true });
      return;
    }
    if (fjalekalimi.length < 6) {
      setMesazhi({ tekst: "Fjalëkalimi duhet t'i ketë së paku 6 karaktere.", gabim: true });
      return;
    }

    setDuke(true);
    setMesazhi(null);
    try {
      if (cili === "hyr") {
        await hyr(email, fjalekalimi);
        router.back();
      } else {
        const status = await krijoLlogari(email, fjalekalimi);
        if (status === "hyri") {
          router.back();
        } else {
          setMesazhi({
            tekst: "Llogaria u krijua. Kontrollo email-in për konfirmim, pastaj hyr.",
            gabim: false,
          });
        }
      }
    } catch (e) {
      setMesazhi({ tekst: (e as Error).message, gabim: true });
    } finally {
      setDuke(false);
    }
  }

  return (
    <View style={styles.ekrani}>
      <Text style={styles.logo}>pricely<Text style={styles.pika}>.</Text></Text>
      <Text style={styles.titulli}>Mirë se erdhe!</Text>
      <Text style={styles.nentitulli}>Hyr ose krijo llogarinë tënde për të krahasuar çmimet.</Text>

      <TextInput
        style={styles.fusha}
        placeholder="Email-i"
        placeholderTextColor="#78857B"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        autoComplete="email"
        keyboardType="email-address"
      />
      <TextInput
        style={styles.fusha}
        placeholder="Fjalëkalimi (minimumi 6 karaktere)"
        placeholderTextColor="#78857B"
        value={fjalekalimi}
        onChangeText={setFjalekalimi}
        secureTextEntry
        autoComplete="password"
      />

      {mesazhi ? (
        <Text accessibilityRole="alert" style={mesazhi.gabim ? styles.gabimi : styles.info}>
          {mesazhi.tekst}
        </Text>
      ) : null}

      <Pressable
        style={[styles.butoni, duke && styles.duke]}
        onPress={() => void vepro("hyr")}
        disabled={duke}
        accessibilityRole="button"
      >
        <Text style={styles.butoniTekst}>{duke ? "Prisni…" : "Hyr"}</Text>
      </Pressable>
      <Pressable
        style={[styles.dytesor, duke && styles.duke]}
        onPress={() => void vepro("krijo")}
        disabled={duke}
        accessibilityRole="button"
      >
        <Text style={styles.dytesorTekst}>Krijo llogari</Text>
      </Pressable>
      <Text style={styles.privacy}>Çmimet e raportuara prej teje ruhen në llogarinë tënde.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  ekrani: { flex: 1, padding: 24, gap: 13, justifyContent: "center", backgroundColor: "#F6F7F2" },
  logo: { color: "#1B4732", fontSize: 38, fontWeight: "900", letterSpacing: -1.5 },
  pika: { color: "#C8F36A" },
  titulli: { fontSize: 23, fontWeight: "900", color: "#1D2D24", marginTop: 8 },
  nentitulli: { fontSize: 14, lineHeight: 21, color: "#78857B", marginBottom: 10 },
  fusha: { padding: 15, fontSize: 15, borderRadius: 14, borderWidth: 1, borderColor: "#E7EBE3", backgroundColor: "#FFFFFF", color: "#1D2D24" },
  gabimi: { color: "#B85447", fontSize: 12, lineHeight: 18 },
  info: { color: "#1B4732", fontSize: 12, lineHeight: 18 },
  butoni: { marginTop: 5, padding: 15, borderRadius: 14, backgroundColor: "#1B4732", alignItems: "center" },
  butoniTekst: { color: "#FFFFFF", fontWeight: "800", fontSize: 15 },
  dytesor: { padding: 14, borderRadius: 14, borderWidth: 1.5, borderColor: "#1B4732", alignItems: "center" },
  dytesorTekst: { color: "#1B4732", fontWeight: "800", fontSize: 14 },
  privacy: { color: "#78857B", fontSize: 10, textAlign: "center", marginTop: 7 },
  duke: { opacity: 0.6 },
});
