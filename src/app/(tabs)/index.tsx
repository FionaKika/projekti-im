import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { spacing, type Palette } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function HomeScreen() {
  const { products, loading, error } = useProducts();
  const { perdoruesi } = useSesioni();
  const { t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.brandLockup}>
          <View style={styles.brandIcon}>
            <SymbolView name={{ ios: 'basket.fill', android: 'shopping_basket', web: 'shopping_basket' }} tintColor={palette.white} size={20} />
          </View>
          <View>
            <Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text>
            <View style={styles.locationRow}>
              <SymbolView name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }} tintColor={palette.leaf} size={13} />
              <Text style={styles.location}>{t('Mitrovicë, Kosovë', 'Mitrovica, Kosovo')}</Text>
            </View>
          </View>
        </View>
        <Link href="/(tabs)/profile" asChild>
          <Pressable style={styles.avatar} accessibilityLabel={t('Hap profilin', 'Open profile')} accessibilityRole="button">
            <Text style={styles.avatarText}>{perdoruesi?.email?.[0]?.toUpperCase() ?? 'P'}</Text>
          </Pressable>
        </Link>
      </View>

      <Link href="/(tabs)/search" asChild>
        <Pressable style={styles.searchBox} accessibilityRole="button">
          <View style={styles.searchIcon}>
            <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.forest} size={18} />
          </View>
          <Text style={styles.searchPlaceholder}>{t('Kërko produkt, markë ose barkod', 'Search products, brands or barcodes')}</Text>
          <View style={styles.scanShortcut}>
            <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={19} />
          </View>
        </Pressable>
      </Link>

      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <View style={styles.trustBadge}>
            <View style={styles.trustDot} />
            <Text style={styles.eyebrow}>{t('KRAHASIM ÇMIMESH NË MITROVICË', 'PRICE COMPARISON IN MITROVICA')}</Text>
          </View>
          <Text style={styles.heroTitle}>{t('Bli me më shumë siguri.', 'Shop with more confidence.')}</Text>
          <Text style={styles.heroText}>{t('Kontrollo çmimet e raportuara dhe të miratuara para se të shkosh në market.', 'Check reported and approved prices before you go shopping.')}</Text>
          <Link href="/(tabs)/scan" asChild>
            <Pressable style={styles.heroButton} accessibilityRole="button">
              <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.accentInk} size={19} />
              <Text style={styles.heroButtonText}>{t('Skano barkodin', 'Scan a barcode')}</Text>
              <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} tintColor={palette.accentInk} size={16} />
            </Pressable>
          </Link>
        </View>
        <View pointerEvents="none" style={styles.heroOrbOuter} />
        <View pointerEvents="none" style={styles.heroOrbInner} />
        <View pointerEvents="none" style={styles.heroSparkle}>
          <SymbolView name={{ ios: 'sparkle', android: 'auto_awesome', web: 'auto_awesome' }} tintColor={palette.lime} size={21} />
        </View>
      </View>

      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleWrap}>
          <Text style={styles.sectionTitle}>{t('Çmimet në katalog', 'Prices in the catalog')}</Text>
          <Text style={styles.sectionSub}>{t(`${products.length} produkte të miratuara`, `${products.length} approved products`)}</Text>
        </View>
        <Link href="/(tabs)/search" asChild>
          <Pressable style={styles.seeAll} accessibilityRole="button">
            <Text style={styles.seeAllText}>{t('Shiko katalogun', 'View catalog')}</Text>
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.forest} size={12} />
          </Pressable>
        </Link>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loading} color={palette.forest} />
      ) : error ? (
        <View style={styles.stateCard}><Text style={styles.stateTitle}>{t('Katalogu nuk u ngarkua', 'Could not load the catalog')}</Text><Text style={styles.stateText}>{error}</Text></View>
      ) : products.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalCards}>
          {products.slice(0, 6).map((product) => <ProductCard key={product.id} product={product} compact />)}
        </ScrollView>
      ) : (
        <View style={styles.emptyCatalog}>
          <View style={styles.emptyIcon}>
            <SymbolView name={{ ios: 'basket', android: 'shopping_basket', web: 'shopping_basket' }} tintColor={palette.forest} size={21} />
          </View>
          <View style={styles.emptyCopy}>
            <Text style={styles.emptyTitle}>{t('Katalogu po plotësohet', 'Catalog is being prepared')}</Text>
            <Text style={styles.emptyText}>{t('Produktet dhe çmimet do të shfaqen këtu pasi të shtohen dhe miratohen.', 'Products and prices will appear here once added and approved.')}</Text>
          </View>
        </View>
      )}

      <Link href="/(tabs)/scan" asChild>
        <Pressable style={styles.contributeCard} accessibilityRole="button">
          <View style={styles.contributeIcon}>
            <SymbolView name={{ ios: 'plus', android: 'add', web: 'add' }} tintColor={palette.forest} size={19} />
          </View>
          <View style={styles.contributeCopy}>
            <Text style={styles.contributeTitle}>{t('Ndihmo me një çmim', 'Contribute a price')}</Text>
            <Text style={styles.contributeText}>{t('Raporto çmimin që sheh në market.', 'Report a price you see in a store.')}</Text>
          </View>
          <View style={styles.contributeArrow}>
            <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} tintColor={palette.forest} size={15} />
          </View>
        </Pressable>
      </Link>

      <View style={styles.trustNote}>
        <SymbolView name={{ ios: 'checkmark.shield.fill', android: 'verified_user', web: 'verified_user' }} tintColor={palette.leaf} size={16} />
        <Text style={styles.disclaimer}>{t('Çmimet bëhen publike pasi të verifikohen.', 'Prices are made public after verification.')}</Text>
      </View>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { paddingHorizontal: spacing.page, paddingTop: 14, paddingBottom: 32 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 17 },
  brandLockup: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  brandIcon: { width: 42, height: 42, borderRadius: 15, backgroundColor: palette.accent, alignItems: 'center', justifyContent: 'center' },
  brand: { color: palette.ink, fontSize: 22, fontWeight: '900', letterSpacing: -0.8 },
  brandDot: { color: palette.leaf },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 1 },
  location: { color: palette.muted, fontSize: 10, fontWeight: '600' },
  avatar: { width: 42, height: 42, borderRadius: 15, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', borderColor: palette.line, borderWidth: 1 },
  avatarText: { color: palette.forest, fontSize: 14, fontWeight: '800' },
  searchBox: { height: 58, borderRadius: 19, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', gap: 10, paddingHorizontal: 9, marginBottom: 16 },
  searchIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  searchPlaceholder: { color: palette.muted, fontSize: 12, flex: 1 },
  scanShortcut: { width: 40, height: 40, borderRadius: 14, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  hero: { overflow: 'hidden', position: 'relative', borderRadius: 27, backgroundColor: palette.night, padding: 21, minHeight: 251, marginBottom: 25, borderWidth: 1, borderColor: palette.line },
  heroContent: { zIndex: 1 },
  heroOrbOuter: { position: 'absolute', right: -66, bottom: -88, width: 235, height: 235, borderRadius: 120, borderWidth: 1, borderColor: palette.line },
  heroOrbInner: { position: 'absolute', right: -27, bottom: -49, width: 156, height: 156, borderRadius: 80, borderWidth: 1, borderColor: palette.line },
  heroSparkle: { position: 'absolute', top: 24, right: 23, opacity: 0.85 },
  trustBadge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: palette.surfaceRaised, borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 14 },
  trustDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.lime },
  eyebrow: { color: palette.leaf, fontSize: 8, letterSpacing: 0.85, fontWeight: '800' },
  heroTitle: { color: palette.ink, fontSize: 29, lineHeight: 35, fontWeight: '900', letterSpacing: -0.8, maxWidth: 280 },
  heroText: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 7, maxWidth: 290 },
  heroButton: { height: 45, marginTop: 18, backgroundColor: palette.accent, borderRadius: 14, paddingHorizontal: 14, alignItems: 'center', flexDirection: 'row', alignSelf: 'flex-start', gap: 9 },
  heroButtonText: { color: palette.accentInk, fontWeight: '800', fontSize: 11 },
  sectionHeader: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 12 },
  sectionTitleWrap: { flex: 1 },
  sectionTitle: { color: palette.ink, fontSize: 18, fontWeight: '900', letterSpacing: -0.3 },
  sectionSub: { color: palette.muted, fontSize: 10, marginTop: 3 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingBottom: 2 },
  seeAllText: { color: palette.forest, fontSize: 10, fontWeight: '800' },
  horizontalCards: { gap: 11, paddingBottom: 3 },
  loading: { marginVertical: 25 },
  stateCard: { padding: 16, borderRadius: 18, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1 },
  stateTitle: { color: palette.ink, fontSize: 13, fontWeight: '800' },
  stateText: { color: palette.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  emptyCatalog: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 19, padding: 15 },
  emptyIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  emptyCopy: { flex: 1 },
  emptyTitle: { color: palette.ink, fontWeight: '800', fontSize: 12 },
  emptyText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  contributeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: palette.soft, borderRadius: 19, marginTop: 18, padding: 14, borderWidth: 1, borderColor: palette.line },
  contributeIcon: { width: 39, height: 39, borderRadius: 14, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  contributeCopy: { flex: 1 },
  contributeTitle: { color: palette.ink, fontWeight: '800', fontSize: 12 },
  contributeText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  contributeArrow: { width: 31, height: 31, borderRadius: 11, backgroundColor: palette.surfaceRaised, alignItems: 'center', justifyContent: 'center' },
  trustNote: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 15 },
  disclaimer: { color: palette.muted, fontSize: 9 },
}); }
