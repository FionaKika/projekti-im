import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';

import { useLanguage } from '../context/language';
import { ndryshoFjalekalimin, shkembyeKodRikthimi } from '../lib/sesioni';

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#15111F', backgroundImage: 'linear-gradient(145deg, #171221 0%, #281A3A 48%, #141B2B 100%)' },
  content: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 25, paddingVertical: 34 },
  brand: { color: '#F8F5FF', fontSize: 28, fontWeight: '900', letterSpacing: -1 },
  title: { color: '#F8F5FF', fontSize: 27, lineHeight: 34, fontWeight: '900', marginTop: 23 },
  subtitle: { color: '#C9C2D7', fontSize: 13, lineHeight: 20, marginTop: 7, marginBottom: 22 },
  form: { backgroundColor: '#211A2C', borderColor: '#3B304C', borderWidth: 1, borderRadius: 24, padding: 19 },
  label: { color: '#EAE5F1', fontSize: 10, letterSpacing: 0.6, fontWeight: '700', marginBottom: 7 },
  input: { minHeight: 51, paddingHorizontal: 14, fontSize: 13, borderRadius: 15, borderWidth: 1, borderColor: '#43374F', backgroundColor: '#17131F', color: '#F8F5FF' },
  secondLabel: { marginTop: 16 },
  message: { color: '#FF9AA5', fontSize: 12, lineHeight: 18, marginTop: 13 },
  button: { minHeight: 51, borderRadius: 16, backgroundColor: '#6E4CB3', backgroundImage: 'linear-gradient(125deg, #8966D0 0%, #6243AC 100%)', alignItems: 'center', justifyContent: 'center', marginTop: 19 },
  buttonText: { color: '#FFFFFF', fontWeight: '800', fontSize: 13 },
  back: { alignSelf: 'center', padding: 14, marginTop: 8 },
  backText: { color: '#C8AEFF', fontWeight: '700', fontSize: 12 },
});

type Gjendja = 'duke-verifikuar' | 'gati' | 'gabim' | 'ruajtur';

export default function ResetPassword() {
  const { t } = useLanguage();
  const { code: paramCode } = useLocalSearchParams<{ code?: string }>();
  const code = typeof paramCode === 'string' ? paramCode : undefined;
  const [gjendja, setGjendja] = useState<Gjendja>(code ? 'duke-verifikuar' : 'gabim');
  const [fjalekalimi, setFjalekalimi] = useState('');
  const [perseritja, setPerseritja] = useState('');
  const [mesazhi, setMesazhi] = useState('');
  const [duke, setDuke] = useState(false);

  useEffect(() => {
    let aktiv = true;
    if (!code) return () => { aktiv = false; };
    void shkembyeKodRikthimi(code).then(() => {
      if (aktiv) setGjendja('gati');
    }).catch(() => {
      if (aktiv) setGjendja('gabim');
    });
    return () => { aktiv = false; };
  }, [code]);

  async function ruajFjalekalimin() {
    if (fjalekalimi.length < 6) {
      setMesazhi(t("Fjalëkalimi duhet t'i ketë së paku 6 karaktere.", 'Your password must be at least 6 characters.'));
      return;
    }
    if (fjalekalimi !== perseritja) {
      setMesazhi(t('Fjalëkalimet nuk përputhen.', 'The passwords do not match.'));
      return;
    }
    setDuke(true);
    setMesazhi('');
    try {
      await ndryshoFjalekalimin(fjalekalimi);
      setGjendja('ruajtur');
    } catch {
      setMesazhi(t('Nuk u ruajt fjalëkalimi. Kërko një lidhje të re dhe provo përsëri.', 'Password could not be saved. Request a new link and try again.'));
    } finally {
      setDuke(false);
    }
  }

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled" showsVerticalScrollIndicator={false}>
      <Text style={styles.brand}>pricely.</Text>
      <Text style={styles.title}>{t('Rivendos fjalëkalimin', 'Reset your password')}</Text>
      <Text style={styles.subtitle}>{t('Zgjidh një fjalëkalim të ri për llogarinë tënde.', 'Choose a new password for your account.')}</Text>
      {gjendja === 'duke-verifikuar' ? (
        <View style={styles.form}><ActivityIndicator color="#C8AEFF" /><Text style={styles.subtitle}>{t('Po verifikojmë lidhjen…', 'Verifying your link…')}</Text></View>
      ) : gjendja === 'gabim' ? (
        <View style={styles.form}>
          <Text style={styles.message}>{t('Lidhja ka skaduar ose është përdorur. Kërko një lidhje të re nga faqja e hyrjes.', 'This link expired or was already used. Request a new link from the sign-in screen.')}</Text>
          <Pressable style={styles.button} onPress={() => router.replace('/hyrja')}><Text style={styles.buttonText}>{t('Kthehu te hyrja', 'Back to sign in')}</Text></Pressable>
        </View>
      ) : gjendja === 'ruajtur' ? (
        <View style={styles.form}>
          <Text style={styles.message}>{t('Fjalëkalimi u ndryshua me sukses.', 'Your password was changed successfully.')}</Text>
          <Pressable style={styles.button} onPress={() => router.replace('/(tabs)')}><Text style={styles.buttonText}>{t('Vazhdo në Pricely', 'Continue to Pricely')}</Text></Pressable>
        </View>
      ) : (
        <View style={styles.form}>
          <Text style={styles.label}>{t('FJALËKALIMI I RI', 'NEW PASSWORD')}</Text>
          <TextInput style={styles.input} value={fjalekalimi} onChangeText={setFjalekalimi} secureTextEntry autoComplete="new-password" placeholder={t('Së paku 6 karaktere', 'At least 6 characters')} placeholderTextColor="#AAA0B8" />
          <Text style={[styles.label, styles.secondLabel]}>{t('PËRSËRIT FJALËKALIMIN', 'CONFIRM PASSWORD')}</Text>
          <TextInput style={styles.input} value={perseritja} onChangeText={setPerseritja} secureTextEntry autoComplete="new-password" placeholder={t('Shkruaje përsëri', 'Enter it again')} placeholderTextColor="#AAA0B8" />
          {mesazhi ? <Text accessibilityRole="alert" style={styles.message}>{mesazhi}</Text> : null}
          <Pressable style={styles.button} onPress={() => void ruajFjalekalimin()} disabled={duke}>
            {duke ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.buttonText}>{t('Ruaj fjalëkalimin e ri', 'Save new password')}</Text>}
          </Pressable>
        </View>
      )}
      <Pressable style={styles.back} onPress={() => router.replace('/hyrja')}><Text style={styles.backText}>{t('Kthehu te hyrja', 'Back to sign in')}</Text></Pressable>
    </ScrollView>
  );
}
