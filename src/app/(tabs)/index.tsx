import { Link } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { palette, spacing } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';

export default function HomeScreen() {
  const { products, loading, error } = useProducts();
  const { perdoruesi } = useSesioni();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text>
          <View style={styles.locationRow}>
            <SymbolView name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }} tintColor={palette.leaf} size={14} />
            <Text style={styles.location}>Mitrovicë, Kosovë</Text>
          </View>
        </View>
        <Link href="/(tabs)/profile" asChild>
          <Pressable style={styles.avatar} accessibilityLabel="Hap profilin" accessibilityRole="button">
            <Text style={styles.avatarText}>{perdoruesi?.email?.[0]?.toUpperCase() ?? 'P'}</Text>
          </Pressable>
        </Link>
      </View>

      <Link href="/(tabs)/search" asChild>
        <Pressable style={styles.searchBox} accessibilityRole="button">
          <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.muted} size={18} />
          <Text style={styles.searchPlaceholder}>Kërko produkt, markë ose barkod</Text>
          <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={20} />
        </Pressable>
      </Link>

      <View style={styles.hero}>
        <View style={styles.heroContent}>
          <View style={styles.trustBadge}>
            <View style={styles.trustDot} />
            <Text style={styles.eyebrow}>KRAHASIM ÇMIMESH NË MITROVICË</Text>
          </View>
          <Text style={styles.heroTitle}>Bli me më shumë siguri.</Text>
          <Text style={styles.heroText}>Kontrollo çmimet e raportuara dhe të miratuara para se të shkosh në market.</Text>
          <Link href="/(tabs)/scan" asChild>
            <Pressable style={styles.heroButton} accessibilityRole="button">
              <SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={19} />
              <Text style={styles.heroButtonText}>Skano barkodin</Text>
              <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} tintColor={palette.forest} size={16} />
            </Pressable>
          </Link>
        </View>
        <View pointerEvents="none" style={styles.heroOrnament} />
      </View>

      <View style={styles.sectionHeader}>
        <View style={styles.sectionTitleWrap}>
          <Text style={styles.sectionTitle}>Çmimet në katalog</Text>
          <Text style={styles.sectionSub}>{products.length} produkte të miratuara</Text>
        </View>
        <Link href="/(tabs)/search" asChild>
          <Pressable style={styles.seeAll} accessibilityRole="button">
            <Text style={styles.seeAllText}>Shiko katalogun</Text>
            <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.forest} size={12} />
          </Pressable>
        </Link>
      </View>

      {loading ? (
        <ActivityIndicator style={styles.loading} color={palette.forest} />
      ) : error ? (
        <View style={styles.stateCard}><Text style={styles.stateTitle}>Katalogu nuk u ngarkua</Text><Text style={styles.stateText}>{error}</Text></View>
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
            <Text style={styles.emptyTitle}>Katalogu po plotësohet</Text>
            <Text style={styles.emptyText}>Produktet dhe çmimet do të shfaqen këtu pasi të shtohen dhe miratohen.</Text>
          </View>
        </View>
      )}

      <Link href="/(tabs)/scan" asChild>
        <Pressable style={styles.contributeCard} accessibilityRole="button">
          <View style={styles.contributeIcon}>
            <SymbolView name={{ ios: 'plus', android: 'add', web: 'add' }} tintColor={palette.forest} size={19} />
          </View>
          <View style={styles.contributeCopy}>
            <Text style={styles.contributeTitle}>Ndihmo me një çmim</Text>
            <Text style={styles.contributeText}>Raporto çmimin që sheh në market.</Text>
          </View>
          <SymbolView name={{ ios: 'arrow.right', android: 'arrow_forward', web: 'arrow_forward' }} tintColor={palette.forest} size={16} />
        </Pressable>
      </Link>

      <Text style={styles.disclaimer}>Çmimet bëhen publike pasi të verifikohen.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { paddingHorizontal: spacing.page, paddingTop: 14, paddingBottom: 30 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  brand: { color: palette.ink, fontSize: 29, fontWeight: '800', letterSpacing: -1.2 },
  brandDot: { color: palette.leaf },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 1 },
  location: { color: palette.muted, fontSize: 12, fontWeight: '600' },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center', borderColor: palette.line, borderWidth: 1 },
  avatarText: { color: palette.forest, fontSize: 15, fontWeight: '800' },
  searchBox: { height: 54, borderRadius: 16, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', gap: 11, paddingHorizontal: 15, marginBottom: 17 },
  searchPlaceholder: { color: palette.muted, fontSize: 12, flex: 1 },
  hero: { overflow: 'hidden', position: 'relative', borderRadius: 24, backgroundColor: palette.forest, padding: 21, marginBottom: 27 },
  heroContent: { zIndex: 1 },
  heroOrnament: { position: 'absolute', right: -44, bottom: -75, width: 210, height: 210, borderRadius: 110, borderWidth: 1, borderColor: '#FFFFFF1E' },
  trustBadge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#FFFFFF14', borderRadius: 18, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 15 },
  trustDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.lime },
  eyebrow: { color: '#E0ECCF', fontSize: 9, letterSpacing: 0.8, fontWeight: '700' },
  heroTitle: { color: palette.white, fontSize: 30, lineHeight: 36, fontWeight: '800', letterSpacing: -0.6, maxWidth: 280 },
  heroText: { color: '#D1DDD4', fontSize: 13, lineHeight: 19, marginTop: 8, maxWidth: 300 },
  heroButton: { height: 45, marginTop: 18, backgroundColor: palette.lime, borderRadius: 13, paddingHorizontal: 14, alignItems: 'center', flexDirection: 'row', alignSelf: 'flex-start', gap: 9 },
  heroButtonText: { color: palette.forest, fontWeight: '800', fontSize: 12 },
  sectionHeader: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 13 },
  sectionTitleWrap: { flex: 1 },
  sectionTitle: { color: palette.ink, fontSize: 18, fontWeight: '800', letterSpacing: -0.2 },
  sectionSub: { color: palette.muted, fontSize: 11, marginTop: 3 },
  seeAll: { flexDirection: 'row', alignItems: 'center', gap: 3, paddingBottom: 2 },
  seeAllText: { color: palette.forest, fontSize: 10, fontWeight: '700' },
  horizontalCards: { gap: 11, paddingBottom: 4 },
  loading: { marginVertical: 25 },
  stateCard: { padding: 16, borderRadius: 17, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1 },
  stateTitle: { color: palette.ink, fontSize: 13, fontWeight: '800' },
  stateText: { color: palette.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  emptyCatalog: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 18, padding: 15 },
  emptyIcon: { width: 42, height: 42, borderRadius: 14, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  emptyCopy: { flex: 1 },
  emptyTitle: { color: palette.ink, fontWeight: '800', fontSize: 12 },
  emptyText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  contributeCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#EAF0E7', borderRadius: 18, marginTop: 18, padding: 15 },
  contributeIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center' },
  contributeCopy: { flex: 1 },
  contributeTitle: { color: palette.ink, fontWeight: '800', fontSize: 12 },
  contributeText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  disclaimer: { textAlign: 'center', color: palette.muted, fontSize: 9, marginTop: 15 },
});
