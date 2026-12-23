import { useEffect, useState } from 'react';
import { ActivityIndicator, Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router } from 'expo-router';
import * as Linking from 'expo-linking';

import { dergoRikthimFjalekalimi, hyr, krijoLlogari, useSesioni } from '../lib/sesioni';
import { useLanguage } from '../context/language';

const loginColors = {
  ink: '#201A2B',
  purple: '#7652B9',
  muted: '#746E80',
  line: '#E7E0F0',
  soft: '#F1EBF8',
  white: '#FFFFFF',
  danger: '#B84F5B',
  success: '#287852',
  onDark: '#F8F5FF',
  onDarkMuted: '#C9C2D7',
};

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#15111F',
    backgroundImage: 'linear-gradient(145deg, #171221 0%, #281A3A 48%, #141B2B 100%)',
  },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 25, paddingVertical: 34 },
  languageRow: { alignSelf: 'flex-end', flexDirection: 'row', alignItems: 'center', gap: 3, padding: 3, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.88)', borderWidth: 1, borderColor: '#E6DDF2', marginBottom: 13 },
  languageIcon: { width: 29, height: 29, borderRadius: 15, backgroundColor: loginColors.soft, alignItems: 'center', justifyContent: 'center', marginRight: 2 },
  globe: { width: 16, height: 16, borderWidth: 1.4, borderColor: loginColors.purple, borderRadius: 8, alignItems: 'center', justifyContent: 'center' },
  globeMeridian: { position: 'absolute', width: 7, height: 13, borderWidth: 1, borderColor: loginColors.purple, borderRadius: 5 },
  globeEquator: { position: 'absolute', width: 12, height: 1, backgroundColor: loginColors.purple },
  languageButton: { minWidth: 39, height: 29, paddingHorizontal: 9, alignItems: 'center', justifyContent: 'center', borderRadius: 12 },
  languageButtonActive: { backgroundColor: loginColors.purple },
  languageText: { color: loginColors.muted, fontSize: 9, letterSpacing: 0.45, fontWeight: '800' },
  languageTextActive: { color: loginColors.white, fontWeight: '900' },
  brandMark: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 9, paddingHorizontal: 10, paddingVertical: 8, borderRadius: 16, backgroundColor: 'rgba(255,255,255,0.9)', borderWidth: 1, borderColor: '#E7E0F0', marginBottom: 32 },
  brandIcon: { width: 38, height: 38, borderRadius: 11 },
  brand: { color: loginColors.ink, fontSize: 22, fontWeight: '900', letterSpacing: -0.8 },
  brandDot: { color: loginColors.purple },
  kicker: { color: '#C8AEFF', fontSize: 10, letterSpacing: 1.4, fontWeight: '800' },
  title: { fontSize: 30, lineHeight: 36, fontWeight: '900', letterSpacing: -0.7, color: loginColors.onDark, marginTop: 7 },
  subtitle: { fontSize: 13, lineHeight: 20, color: loginColors.onDarkMuted, marginTop: 6, marginBottom: 23 },
  form: { backgroundColor: '#211A2C', borderColor: '#3B304C', borderWidth: 1, borderRadius: 24, padding: 19, shadowColor: '#000000', shadowOpacity: 0.24, shadowRadius: 20, shadowOffset: { width: 0, height: 10 }, elevation: 5 },
  label: { color: '#EAE5F1', fontSize: 10, letterSpacing: 0.6, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 51, paddingHorizontal: 14, fontSize: 13, borderRadius: 15, borderWidth: 1, borderColor: '#43374F', backgroundColor: '#17131F', color: '#F8F5FF' },
  passwordLabel: { marginTop: 16 },
  resetLink: { alignSelf: 'flex-end', paddingVertical: 10, paddingLeft: 8 },
  resetLinkText: { color: '#C8AEFF', fontSize: 11, fontWeight: '700' },
  error: { color: loginColors.danger, fontSize: 11, lineHeight: 17, marginTop: 12 },
  success: { color: loginColors.success, fontSize: 11, lineHeight: 17, marginTop: 12 },
  primaryButton: { minHeight: 51, borderRadius: 16, backgroundColor: '#6E4CB3', backgroundImage: 'linear-gradient(125deg, #8966D0 0%, #6243AC 100%)', alignItems: 'center', justifyContent: 'center', marginTop: 19 },
  primaryText: { color: loginColors.white, fontWeight: '800', fontSize: 13 },
  secondaryButton: { minHeight: 47, borderRadius: 14, borderWidth: 1, borderColor: loginColors.line, backgroundColor: loginColors.white, alignItems: 'center', justifyContent: 'center', marginTop: 9 },
  secondaryText: { color: loginColors.purple, fontWeight: '700', fontSize: 12 },
  disabled: { opacity: 0.65 },
  privacy: { flexDirection: 'row', alignItems: 'flex-start', gap: 9, paddingHorizontal: 4, marginTop: 18 },
  privacyMark: { color: loginColors.purple, fontSize: 13, fontWeight: '900' },
  privacyText: { flex: 1, color: loginColors.onDarkMuted, fontSize: 10, lineHeight: 16 },
});

export default function Hyrja() {
  const { language, setLanguage, t } = useLanguage();
  const { perdoruesi } = useSesioni();
  const perdoruesiId = perdoruesi?.id;
  const [email, setEmail] = useState('');
  const [fjalekalimi, setFjalekalimi] = useState('');
  const [mesazhi, setMesazhi] = useState<{ tekst: string; gabim: boolean } | null>(null);
  const [veprimiAktiv, setVeprimiAktiv] = useState<'hyr' | 'krijo' | 'rikthim' | null>(null);
  const duke = veprimiAktiv !== null;

  useEffect(() => {
    if (perdoruesiId) router.replace('/(tabs)');
  }, [perdoruesiId]);

  function gabimiNeShqipAnglisht(e: unknown) {
    const gabimi = e instanceof Error ? e.message.toLowerCase() : '';
    if (gabimi.includes('invalid login credentials')) return t('Email-i ose fjalëkalimi nuk është i saktë. Provo përsëri ose rivendos fjalëkalimin.', 'Email or password is incorrect. Try again or reset your password.');
    if (gabimi.includes('user already registered') || gabimi.includes('already been registered')) return t('Ky email ka llogari tashmë. Hyr ose rivendos fjalëkalimin.', 'An account already uses this email. Sign in or reset your password.');
    if (gabimi.includes('email not confirmed')) return t('Konfirmo email-in nga mesazhi që të është dërguar, pastaj provo përsëri.', 'Confirm your email using the message we sent, then try again.');
    if (gabimi.includes('network') || gabimi.includes('fetch')) return t('Nuk u lidhëm me shërbimin. Kontrollo internetin dhe provo përsëri.', 'Could not connect. Check your internet and try again.');
    return t('Veprimi nuk u krye. Kontrollo të dhënat dhe provo përsëri.', 'The action could not be completed. Check your details and try again.');
  }

  async function vepro(cili: 'hyr' | 'krijo') {
    if (!email.trim() || !fjalekalimi) {
      setMesazhi({ tekst: t('Shkruani email-in dhe fjalëkalimin.', 'Enter your email and password.'), gabim: true });
      return;
    }
    if (fjalekalimi.length < 6) {
      setMesazhi({ tekst: t("Fjalëkalimi duhet t'i ketë së paku 6 karaktere.", 'Your password must be at least 6 characters.'), gabim: true });
      return;
    }

    setVeprimiAktiv(cili);
    setMesazhi(null);
    try {
      if (cili === 'hyr') {
        await hyr(email, fjalekalimi);
      } else if ((await krijoLlogari(email, fjalekalimi)) === 'konfirmo') {
        setMesazhi({ tekst: t('Llogaria u krijua. Kontrollo email-in për konfirmim, pastaj hyr.', 'Account created. Check your email to confirm it, then sign in.'), gabim: false });
      }
    } catch (e) {
      setMesazhi({ tekst: gabimiNeShqipAnglisht(e), gabim: true });
    } finally {
      setVeprimiAktiv(null);
    }
  }

  async function kerkoRikthimFjalekalimi() {
    if (!email.trim()) {
      setMesazhi({ tekst: t('Shkruaj email-in dhe pastaj shtyp “Ke harruar fjalëkalimin?”.', 'Enter your email first, then tap “Forgot password?”.'), gabim: true });
      return;
    }
    setVeprimiAktiv('rikthim');
    setMesazhi(null);
    try {
      await dergoRikthimFjalekalimi(email, Linking.createURL('/reset-password'));
      setMesazhi({ tekst: t('Nëse ekziston llogari me këtë email, do të marrësh lidhjen për rivendosje.', 'If an account exists for this email, you will receive a reset link.'), gabim: false });
    } catch (e) {
      setMesazhi({ tekst: gabimiNeShqipAnglisht(e), gabim: true });
    } finally {
      setVeprimiAktiv(null);
    }
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <View style={styles.languageRow} accessibilityRole="radiogroup" accessibilityLabel={t('Zgjidh gjuhën', 'Choose language')}>
        <View style={styles.languageIcon} accessibilityElementsHidden importantForAccessibility="no-hide-descendants">
          <View style={styles.globe}>
            <View style={styles.globeMeridian} />
            <View style={styles.globeEquator} />
          </View>
        </View>
        <Pressable onPress={() => setLanguage('sq')} style={[styles.languageButton, language === 'sq' && styles.languageButtonActive]} accessibilityRole="radio" accessibilityState={{ selected: language === 'sq' }}>
          <Text style={[styles.languageText, language === 'sq' && styles.languageTextActive]}>SHQ</Text>
        </Pressable>
        <Pressable onPress={() => setLanguage('en')} style={[styles.languageButton, language === 'en' && styles.languageButtonActive]} accessibilityRole="radio" accessibilityState={{ selected: language === 'en' }}>
          <Text style={[styles.languageText, language === 'en' && styles.languageTextActive]}>ENG</Text>
        </Pressable>
      </View>
      <View style={styles.brandMark}>
        <Image source={require('../../assets/images/pricely-icon.png')} style={styles.brandIcon} accessibilityLabel={t('Ikona e Pricely', 'Pricely app icon')} />
        <Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text>
      </View>
      <Text style={styles.kicker}>{t('MIRË SE ERDHE', 'WELCOME')}</Text>
      <Text style={styles.title}>{t('Gjej çmimin më të mirë.', 'Find the best price.')}</Text>
      <Text style={styles.subtitle}>{t('Hyr në llogarinë tënde ose krijo një të re për të vazhduar.', 'Sign in or create an account to continue.')}</Text>

      <View style={styles.form}>
        <Text style={styles.label}>{t('EMAIL-I', 'EMAIL')}</Text>
        <TextInput
          style={styles.input}
          placeholder={t('emri@shembull.com', 'name@example.com')}
          placeholderTextColor="#AAA0B8"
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
          placeholderTextColor="#AAA0B8"
          value={fjalekalimi}
          onChangeText={setFjalekalimi}
          secureTextEntry
          autoComplete="password"
        />

        <Pressable style={styles.resetLink} onPress={() => void kerkoRikthimFjalekalimi()} disabled={duke} accessibilityRole="button">
          {veprimiAktiv === 'rikthim' ? <ActivityIndicator color="#C8AEFF" size="small" /> : <Text style={styles.resetLinkText}>{t('Ke harruar fjalëkalimin?', 'Forgot password?')}</Text>}
        </Pressable>

        {mesazhi ? <Text accessibilityRole="alert" style={mesazhi.gabim ? styles.error : styles.success}>{mesazhi.tekst}</Text> : null}

        <Pressable style={[styles.primaryButton, duke && styles.disabled]} onPress={() => void vepro('hyr')} disabled={duke} accessibilityRole="button">
          {veprimiAktiv === 'hyr' ? <ActivityIndicator color={loginColors.white} /> : <Text style={styles.primaryText}>{t('Hyr në llogari', 'Sign in')}</Text>}
        </Pressable>
        <Pressable style={[styles.secondaryButton, duke && styles.disabled]} onPress={() => void vepro('krijo')} disabled={duke} accessibilityRole="button">
          {veprimiAktiv === 'krijo' ? <ActivityIndicator color={loginColors.purple} /> : <Text style={styles.secondaryText}>{t('Krijo llogari të re', 'Create an account')}</Text>}
        </Pressable>
      </View>

      <View style={styles.privacy}>
        <Text style={styles.privacyMark}>✓</Text>
        <Text style={styles.privacyText}>{t('Të dhënat e raportimeve lidhen me llogarinë tënde dhe kontrollohen para publikimit.', 'Your reports are linked to your account and reviewed before publication.')}</Text>
      </View>
    </ScrollView>
  );
}
