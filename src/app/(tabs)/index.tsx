import { Link } from 'expo-router';
import { ActivityIndicator, ScrollView, StyleSheet, Text, View, Pressable } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { palette, spacing } from '../../design/tokens';
import { useSesioni } from '../../lib/sesioni';

export default function HomeScreen() {
  const { products, loading, error } = useProducts();
  const { perdoruesi } = useSesioni();

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <View>
          <Text style={styles.brand}>pricely<Text style={styles.brandDot}>.</Text></Text>
          <Text style={styles.location}>Mitrovicë, Kosovë</Text>
        </View>
        <Link href="/(tabs)/profile" asChild>
          <Pressable style={styles.avatar} accessibilityLabel="Profili im">
            <Text style={styles.avatarText}>{perdoruesi?.email?.[0]?.toUpperCase() ?? 'P'}</Text>
          </Pressable>
        </Link>
      </View>

      <Link href="/(tabs)/search" asChild>
        <Pressable style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <Text style={styles.searchPlaceholder}>Kërko produkte ose markë</Text>
          <Text style={styles.searchScan}>▦</Text>
        </Pressable>
      </Link>

      <View style={styles.hero}>
        <View style={styles.heroGlow} />
        <View style={styles.trustBadge}><View style={styles.trustDot} /><Text style={styles.eyebrow}>ÇMIME TË MIRATUARA NGA KOMUNITETI</Text></View>
        <Text style={styles.heroTitle}>Bli më me mend.</Text>
        <Text style={styles.heroText}>Krahaso çmimet reale të produkteve të përditshme në Mitrovicë.</Text>
        <Link href="/(tabs)/scan" asChild>
          <Pressable style={styles.heroButton}>
            <Text style={styles.heroButtonText}>▦  Skano një produkt</Text>
            <Text style={styles.heroArrow}>→</Text>
          </Pressable>
        </Link>
        <Text style={styles.heroNote}>Raportimet shfaqen pas verifikimit.</Text>
      </View>

      <View style={styles.sectionHeader}>
        <View>
          <Text style={styles.sectionTitle}>Produktet në katalog</Text>
          <Text style={styles.sectionSub}>{products.length} produkte me çmime të miratuara</Text>
        </View>
        <Link href="/(tabs)/search" style={styles.seeAll}>Shiko të gjitha  →</Link>
      </View>

      {loading ? <ActivityIndicator style={styles.loading} color={palette.forest} /> : error ? <Text style={styles.dataError}>{error}</Text> : products.length ? (
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.horizontalCards}>
          {products.slice(0, 4).map((product) => <ProductCard key={product.id} product={product} compact />)}
        </ScrollView>
      ) : <View style={styles.emptyCatalog}><View style={styles.emptyIcon}><Text style={styles.emptyIconText}>⌕</Text></View><View style={styles.tipCopy}><Text style={styles.tipTitle}>Katalogu po plotësohet</Text><Text style={styles.tipText}>Produktet dhe çmimet do të shfaqen këtu pasi të shtohen dhe verifikohen.</Text></View></View>}

      <View style={styles.tipCard}>
        <View style={styles.tipIcon}><Text style={styles.tipIconText}>✦</Text></View>
        <View style={styles.tipCopy}>
          <Text style={styles.tipTitle}>Çdo çmim ndihmon</Text>
          <Text style={styles.tipText}>Raporto një çmim dhe ndihmo lagjen të kursejë.</Text>
        </View>
        <Link href="/(tabs)/scan" style={styles.tipArrow}>→</Link>
      </View>
      <Text style={styles.disclaimer}>Çmimet publikohen vetëm pas verifikimit.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { paddingHorizontal: spacing.page, paddingTop: 16, paddingBottom: 28 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 },
  brand: { color: palette.ink, fontSize: 28, fontWeight: '900', letterSpacing: -1.2 },
  brandDot: { color: palette.lime },
  location: { color: palette.muted, fontSize: 12, fontWeight: '600', marginTop: 1 },
  avatar: { width: 42, height: 42, borderRadius: 21, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center', borderColor: palette.line, borderWidth: 1 },
  avatarText: { color: palette.forest, fontSize: 15, fontWeight: '800' },
  searchBox: { height: 52, borderRadius: 17, backgroundColor: palette.white, borderWidth: 1, borderColor: palette.line, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 15, marginBottom: 18 },
  searchIcon: { color: palette.muted, fontSize: 26, marginRight: 10, marginTop: -4 },
  searchPlaceholder: { color: palette.muted, fontSize: 14, flex: 1 },
  searchScan: { color: palette.forest, fontSize: 20, fontWeight: '700' },
  hero: { overflow: 'hidden', position: 'relative', borderRadius: 24, backgroundColor: palette.forest, padding: 22, minHeight: 230, marginBottom: 26 },
  heroGlow: { position: 'absolute', right: -45, top: 30, width: 165, height: 165, borderRadius: 90, backgroundColor: '#315C43', opacity: 0.65 },
  trustBadge: { alignSelf: 'flex-start', flexDirection: 'row', alignItems: 'center', gap: 7, backgroundColor: '#FFFFFF14', borderRadius: 20, paddingHorizontal: 10, paddingVertical: 7, marginBottom: 15 },
  trustDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: palette.lime },
  eyebrow: { color: palette.lime, fontSize: 9, letterSpacing: 1.1, fontWeight: '800' },
  heroTitle: { color: palette.white, fontSize: 32, lineHeight: 38, fontWeight: '800', letterSpacing: -0.8 },
  heroText: { color: '#D0DDD3', fontSize: 14, lineHeight: 20, marginTop: 9, maxWidth: 290 },
  heroButton: { height: 43, marginTop: 17, backgroundColor: palette.lime, borderRadius: 14, paddingHorizontal: 13, alignItems: 'center', flexDirection: 'row', alignSelf: 'flex-start', gap: 14 },
  heroButtonText: { color: palette.ink, fontWeight: '800', fontSize: 13 },
  heroArrow: { color: palette.ink, fontSize: 18, fontWeight: '700' },
  heroNote: { color: '#ADC0B2', fontSize: 10, marginTop: 11 },
  sectionHeader: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 14 },
  sectionTitle: { color: palette.ink, fontSize: 19, fontWeight: '800', letterSpacing: -0.3 },
  sectionSub: { color: palette.muted, fontSize: 12, marginTop: 3 },
  seeAll: { color: palette.forest, fontSize: 11, fontWeight: '700', paddingBottom: 2 },
  horizontalCards: { gap: 12, paddingBottom: 5 },
  loading: { marginVertical: 24 }, dataError: { color: palette.muted, fontSize: 12, lineHeight: 18, paddingVertical: 16 },
  tipCard: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#EEF1E8', borderRadius: 18, marginTop: 19, padding: 15 },
  emptyCatalog: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 18, padding: 15 },
  emptyIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  emptyIconText: { color: palette.forest, fontSize: 24 },
  tipIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  tipIconText: { color: palette.forest, fontSize: 19, fontWeight: '800' },
  tipCopy: { flex: 1 },
  tipTitle: { color: palette.ink, fontWeight: '800', fontSize: 13 },
  tipText: { color: palette.muted, fontSize: 11, lineHeight: 16, marginTop: 3 },
  tipArrow: { color: palette.forest, fontSize: 20, fontWeight: '700' },
  disclaimer: { textAlign: 'center', color: palette.muted, fontSize: 10, marginTop: 16 },
});
