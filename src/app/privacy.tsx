import { router } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../context/language';
import { useTheme } from '../context/theme';
import { spacing, type Palette } from '../design/tokens';

const sections = [
  {
    sq: 'Çfarë të dhënash përdorim',
    en: 'What information we use',
    bodySq: 'Për llogarinë përdoret adresa e emailit. Lista e produkteve të ruajtura, zgjedhja e gjuhës dhe pamja ruhen në pajisje. Kur dërgon raport çmimi, marrim produktin, marketin, çmimin, kohën e raportimit, vendndodhjen GPS dhe fotografinë që zgjedh të bashkëngjitësh.',
    bodyEn: 'Your account uses your email address. Saved products, language, and appearance choices are stored on your device. When you submit a price report, we receive the product, store, price, report time, GPS location, and the photo you choose to attach.',
  },
  {
    sq: 'Kamera dhe vendndodhja',
    en: 'Camera and location',
    bodySq: 'Kamera kërkohet vetëm kur nis skanimin e barkodit ose fotografimin e etiketës. Vendndodhja kërkohet vetëm kur nis raportimin e çmimit. Pricely nuk mbledh vendndodhje në prapavijë.',
    bodyEn: 'Camera access is requested only when you start barcode scanning or take a shelf-label photo. Location access is requested only when you start a price report. Pricely does not collect background location.',
  },
  {
    sq: 'Raportet dhe dukshmëria',
    en: 'Reports and visibility',
    bodySq: 'Raportimet e komunitetit shqyrtohen para publikimit. Pas miratimit, mund të shfaqen publikisht produkti, marketi, çmimi, data, afati dhe burimi. Emri i llogarisë, koordinatat GPS dhe fotografia e dëshmisë nuk shfaqen publikisht.',
    bodyEn: 'Community reports are reviewed before publication. Once approved, the product, store, price, date, expiry, and source may be shown publicly. Your account identity, GPS coordinates, and evidence photo are not shown publicly.',
  },
  {
    sq: 'Ruajtja dhe ofruesit',
    en: 'Storage and providers',
    bodySq: 'Të dhënat e llogarisë, raportet dhe fotografitë private ruhen përmes Supabase, që ofron autentikim, bazën e të dhënave dhe ruajtjen e skedarëve. Fotografitë e dëshmisë ruhen në hapësirë private.',
    bodyEn: 'Account data, reports, and private photos are stored through Supabase, which provides authentication, the database, and file storage. Evidence photos are kept in private storage.',
  },
  {
    sq: 'Kontrolli dhe kërkesat',
    en: 'Your choices and requests',
    bodySq: 'Mund të çaktivizosh lejet e kamerës ose vendndodhjes nga cilësimet e pajisjes. Për pyetje ose kërkesë për fshirjen e llogarisë dhe të dhënave, kontakto zhvilluesin përmes emailit të publikuar në listimin e Pricely.',
    bodyEn: 'You can turn off camera or location permissions in your device settings. For questions or to request deletion of your account and data, contact the developer using the email published in the Pricely listing.',
  },
];

export default function PrivacyScreen() {
  const { language, t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <Pressable onPress={() => router.back()} accessibilityRole="button" style={styles.back}>
        <SymbolView name={{ ios: 'arrow.left', android: 'arrow_back', web: 'arrow_back' }} tintColor={palette.forest} size={18} />
        <Text style={styles.backText}>{t('Kthehu', 'Back')}</Text>
      </Pressable>
      <View style={styles.hero}>
        <View style={styles.heroIcon}><SymbolView name={{ ios: 'lock.shield.fill', android: 'verified_user', web: 'verified_user' }} tintColor={palette.forest} size={24} /></View>
        <Text style={styles.kicker}>PRICELY</Text>
        <Text style={styles.title}>{t('Politika e privatësisë', 'Privacy policy')}</Text>
        <Text style={styles.updated}>{t('Përditësuar më 22 dhjetor 2026', 'Updated 22 December 2026')}</Text>
      </View>
      <Text style={styles.intro}>{t(
        'Kjo politikë tregon si trajtohen të dhënat kur përdor Pricely për të kërkuar çmime ose për të raportuar një çmim.',
        'This policy explains how information is handled when you use Pricely to search prices or submit a price report.',
      )}</Text>
      {sections.map((section) => (
        <View key={section.en} style={styles.card}>
          <Text style={styles.heading}>{language === 'sq' ? section.sq : section.en}</Text>
          <Text style={styles.body}>{language === 'sq' ? section.bodySq : section.bodyEn}</Text>
        </View>
      ))}
      <Text style={styles.footer}>Pricely · {t('Kosovë', 'Kosovo')}</Text>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingBottom: 42 },
  back: { flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', gap: 7, marginBottom: 20, paddingVertical: 6 },
  backText: { color: palette.forest, fontSize: 12, fontWeight: '800' },
  hero: { alignItems: 'center', paddingVertical: 26, paddingHorizontal: 20, backgroundColor: palette.soft, borderRadius: 26 },
  heroIcon: { width: 58, height: 58, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.white, borderRadius: 20, marginBottom: 14 },
  kicker: { color: palette.leaf, fontSize: 9, letterSpacing: 2, fontWeight: '900' },
  title: { color: palette.ink, fontSize: 25, lineHeight: 31, fontWeight: '900', textAlign: 'center', marginTop: 7 },
  updated: { color: palette.muted, fontSize: 10, marginTop: 9 },
  intro: { color: palette.muted, fontSize: 12, lineHeight: 19, marginTop: 18, marginBottom: 5 },
  card: { padding: 16, marginTop: 11, backgroundColor: palette.white, borderRadius: 19, borderWidth: 1, borderColor: palette.line },
  heading: { color: palette.ink, fontSize: 13, lineHeight: 19, fontWeight: '900' },
  body: { color: palette.muted, fontSize: 11, lineHeight: 18, marginTop: 7 },
  footer: { color: palette.muted, fontSize: 10, textAlign: 'center', marginTop: 24 },
}); }
