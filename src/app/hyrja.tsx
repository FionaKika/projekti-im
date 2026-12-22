import { useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { palette } from '../design/tokens';
import { hyr, krijoLlogari } from '../lib/sesioni';

export default function Hyrja() {
  const [email, setEmail] = useState('');
  const [fjalekalimi, setFjalekalimi] = useState('');
  const [mesazhi, setMesazhi] = useState<{ tekst: string; gabim: boolean } | null>(null);
  const [duke, setDuke] = useState(false);

  async function vepro(cili: 'hyr' | 'krijo') {
    if (!email.trim() || !fjalekalimi) {
      setMesazhi({ tekst: 'Shkruani email-in dhe fjalëkalimin.', gabim: true });
      return;
    }
    if (fjalekalimi.length < 6) {
      setMesazhi({ tekst: "Fjalëkalimi duhet t'i ketë së paku 6 karaktere.", gabim: true });
      return;
    }

    setDuke(true);
    setMesazhi(null);
    try {
      if (cili === 'hyr') {
        await hyr(email, fjalekalimi);
      } else if ((await krijoLlogari(email, fjalekalimi)) === 'konfirmo') {
        setMesazhi({ tekst: 'Llogaria u krijua. Kontrollo email-in për konfirmim, pastaj hyr.', gabim: false });
      }
    } catch (e) {
      setMesazhi({ tekst: (e as Error).message, gabim: true });
    } finally {
      setDuke(false);
    }
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.brandMark}><Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text></View>
      <Text style={styles.kicker}>MIRË SE ERDHE</Text>
      <Text style={styles.title}>Krahaso më me siguri.</Text>
      <Text style={styles.subtitle}>Hyr në llogarinë tënde ose krijo një të re për të vazhduar.</Text>

      <View style={styles.form}>
        <Text style={styles.label}>EMAIL-I</Text>
        <TextInput
          style={styles.input}
          placeholder="emri@shembull.com"
          placeholderTextColor={palette.muted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          keyboardType="email-address"
        />

        <Text style={[styles.label, styles.passwordLabel]}>FJALËKALIMI</Text>
        <TextInput
          style={styles.input}
          placeholder="Së paku 6 karaktere"
          placeholderTextColor={palette.muted}
          value={fjalekalimi}
          onChangeText={setFjalekalimi}
          secureTextEntry
          autoComplete="password"
        />

        {mesazhi ? <Text accessibilityRole="alert" style={mesazhi.gabim ? styles.error : styles.success}>{mesazhi.tekst}</Text> : null}

        <Pressable style={[styles.primaryButton, duke && styles.disabled]} onPress={() => void vepro('hyr')} disabled={duke} accessibilityRole="button">
          {duke ? <ActivityIndicator color={palette.white} /> : <Text style={styles.primaryText}>Hyr në llogari</Text>}
        </Pressable>
        <Pressable style={[styles.secondaryButton, duke && styles.disabled]} onPress={() => void vepro('krijo')} disabled={duke} accessibilityRole="button">
          <Text style={styles.secondaryText}>Krijo llogari të re</Text>
        </Pressable>
      </View>

      <View style={styles.privacy}>
        <Text style={styles.privacyMark}>✓</Text>
        <Text style={styles.privacyText}>Të dhënat e raportimeve lidhen me llogarinë tënde dhe kontrollohen para publikimit.</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 25, paddingVertical: 34 },
  brandMark: { alignSelf: 'flex-start', paddingHorizontal: 15, paddingVertical: 10, borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, marginBottom: 32 },
  brand: { color: palette.ink, fontSize: 22, fontWeight: '900', letterSpacing: -0.8 },
  brandDot: { color: palette.leaf },
  kicker: { color: palette.leaf, fontSize: 10, letterSpacing: 1.4, fontWeight: '800' },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '900', letterSpacing: -0.7, color: palette.ink, marginTop: 7 },
  subtitle: { fontSize: 13, lineHeight: 20, color: palette.muted, marginTop: 6, marginBottom: 23 },
  form: { backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 24, padding: 19 },
  label: { color: palette.ink, fontSize: 10, letterSpacing: 0.6, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 51, paddingHorizontal: 14, fontSize: 13, borderRadius: 15, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.canvas, color: palette.ink },
  passwordLabel: { marginTop: 16 },
  error: { color: palette.danger, fontSize: 11, lineHeight: 17, marginTop: 12 },
  success: { color: palette.forest, fontSize: 11, lineHeight: 17, marginTop: 12 },
  primaryButton: { minHeight: 51, borderRadius: 16, backgroundColor: palette.forest, alignItems: 'center', justifyContent: 'center', marginTop: 19 },
  primaryText: { color: palette.white, fontWeight: '800', fontSize: 13 },
  secondaryButton: { minHeight: 47, borderRadius: 14, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', marginTop: 9 },
  secondaryText: { color: palette.forest, fontWeight: '700', fontSize: 12 },
  disabled: { opacity: 0.65 },
  privacy: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, paddingHorizontal: 4, marginTop: 18 },
  privacyMark: { color: palette.forest, fontSize: 13, fontWeight: '900' },
  privacyText: { flex: 1, color: palette.muted, fontSize: 10, lineHeight: 16 },
});
