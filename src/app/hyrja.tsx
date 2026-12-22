import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ThemePicker } from '../components/theme-picker';
import { useTheme } from '../context/theme';
import { type Palette } from '../design/tokens';
import { hyr, krijoLlogari } from '../lib/sesioni';
import { useLanguage } from '../context/language';

export default function Hyrja() {
  const { language, setLanguage, t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const [email, setEmail] = useState('');
  const [fjalekalimi, setFjalekalimi] = useState('');
  const [mesazhi, setMesazhi] = useState<{ tekst: string; gabim: boolean } | null>(null);
  const [duke, setDuke] = useState(false);

  async function vepro(cili: 'hyr' | 'krijo') {
    if (!email.trim() || !fjalekalimi) {
      setMesazhi({ tekst: t('Shkruani email-in dhe fjalëkalimin.', 'Enter your email and password.'), gabim: true });
      return;
    }
    if (fjalekalimi.length < 6) {
      setMesazhi({ tekst: t("Fjalëkalimi duhet t'i ketë së paku 6 karaktere.", 'Your password must be at least 6 characters.'), gabim: true });
      return;
    }

    setDuke(true);
    setMesazhi(null);
    try {
      if (cili === 'hyr') {
        await hyr(email, fjalekalimi);
      } else if ((await krijoLlogari(email, fjalekalimi)) === 'konfirmo') {
        setMesazhi({ tekst: t('Llogaria u krijua. Kontrollo email-in për konfirmim, pastaj hyr.', 'Account created. Check your email to confirm it, then sign in.'), gabim: false });
      }
    } catch (e) {
      setMesazhi({ tekst: (e as Error).message, gabim: true });
    } finally {
      setDuke(false);
    }
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.languageRow} accessibilityRole="radiogroup" accessibilityLabel={t('Zgjidh gjuhën', 'Choose language')}>
        <Pressable onPress={() => setLanguage('sq')} style={[styles.languageButton, language === 'sq' && styles.languageButtonActive]} accessibilityRole="radio" accessibilityState={{ selected: language === 'sq' }}>
          <Text style={[styles.languageText, language === 'sq' && styles.languageTextActive]}>Shqip</Text>
        </Pressable>
        <Pressable onPress={() => setLanguage('en')} style={[styles.languageButton, language === 'en' && styles.languageButtonActive]} accessibilityRole="radio" accessibilityState={{ selected: language === 'en' }}>
          <Text style={[styles.languageText, language === 'en' && styles.languageTextActive]}>English</Text>
        </Pressable>
      </View>
      <ThemePicker compact />
      <View style={styles.brandMark}><Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text></View>
      <Text style={styles.kicker}>{t('MIRË SE ERDHE', 'WELCOME')}</Text>
      <Text style={styles.title}>{t('Krahaso më me siguri.', 'Compare with confidence.')}</Text>
      <Text style={styles.subtitle}>{t('Hyr në llogarinë tënde ose krijo një të re për të vazhduar.', 'Sign in or create an account to continue.')}</Text>

      <View style={styles.form}>
        <Text style={styles.label}>{t('EMAIL-I', 'EMAIL')}</Text>
        <TextInput
          style={styles.input}
            placeholder={t('emri@shembull.com', 'name@example.com')}
          placeholderTextColor={palette.muted}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="email"
          keyboardType="email-address"
        />

        <Text style={[styles.label, styles.passwordLabel]}>{t('FJALËKALIMI', 'PASSWORD')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('Së paku 6 karaktere', 'At least 6 characters')}
          placeholderTextColor={palette.muted}
          value={fjalekalimi}
          onChangeText={setFjalekalimi}
          secureTextEntry
          autoComplete="password"
        />

        {mesazhi ? <Text accessibilityRole="alert" style={mesazhi.gabim ? styles.error : styles.success}>{mesazhi.tekst}</Text> : null}

        <Pressable style={[styles.primaryButton, duke && styles.disabled]} onPress={() => void vepro('hyr')} disabled={duke} accessibilityRole="button">
          {duke ? <ActivityIndicator color={palette.white} /> : <Text style={styles.primaryText}>{t('Hyr në llogari', 'Sign in')}</Text>}
        </Pressable>
        <Pressable style={[styles.secondaryButton, duke && styles.disabled]} onPress={() => void vepro('krijo')} disabled={duke} accessibilityRole="button">
          <Text style={styles.secondaryText}>{t('Krijo llogari të re', 'Create an account')}</Text>
        </Pressable>
      </View>

      <View style={styles.privacy}>
        <Text style={styles.privacyMark}>✓</Text>
        <Text style={styles.privacyText}>{t('Të dhënat e raportimeve lidhen me llogarinë tënde dhe kontrollohen para publikimit.', 'Your reports are linked to your account and reviewed before publication.')}</Text>
      </View>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 25, paddingVertical: 34 },
  languageRow: { alignSelf: 'flex-end', flexDirection: 'row', gap: 4, padding: 3, borderRadius: 12, backgroundColor: palette.soft, marginBottom: 13 },
  languageButton: { paddingHorizontal: 11, paddingVertical: 7, borderRadius: 9 },
  languageButtonActive: { backgroundColor: palette.white },
  languageText: { color: palette.muted, fontSize: 10, fontWeight: '700' },
  languageTextActive: { color: palette.forest, fontWeight: '900' },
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
  success: { color: palette.success, fontSize: 11, lineHeight: 17, marginTop: 12 },
  primaryButton: { minHeight: 51, borderRadius: 16, backgroundColor: palette.accent, alignItems: 'center', justifyContent: 'center', marginTop: 19 },
  primaryText: { color: palette.white, fontWeight: '800', fontSize: 13 },
  secondaryButton: { minHeight: 47, borderRadius: 14, borderWidth: 1, borderColor: palette.line, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', marginTop: 9 },
  secondaryText: { color: palette.forest, fontWeight: '700', fontSize: 12 },
  disabled: { opacity: 0.65 },
  privacy: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, paddingHorizontal: 4, marginTop: 18 },
  privacyMark: { color: palette.forest, fontSize: 13, fontWeight: '900' },
  privacyText: { flex: 1, color: palette.muted, fontSize: 10, lineHeight: 16 },
}); }
