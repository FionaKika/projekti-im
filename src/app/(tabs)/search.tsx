import { useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

import { ProductCard } from '../../components/product-card';
import { useProducts } from '../../context/products';
import { palette, spacing } from '../../design/tokens';

export default function SearchScreen() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('Të gjitha');
  const { products: catalog, loading, error } = useProducts();
  const categories = useMemo(() => ['Të gjitha', ...new Set(catalog.map((product) => product.category))], [catalog]);
  const products = useMemo(() => catalog.filter((product) => {
    const matchesQuery = `${product.name} ${product.brand} ${product.category} ${product.barcode}`.toLocaleLowerCase().includes(query.toLocaleLowerCase());
    return matchesQuery && (category === 'Të gjitha' || product.category === category);
  }), [catalog, query, category]);

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
      <Text style={styles.kicker}>KATALOGU</Text>
      <Text style={styles.title}>Gjej çmimin{'\n'}më të mirë.</Text>
      <View style={styles.search}>
        <Text style={styles.searchIcon}>⌕</Text>
        <TextInput value={query} onChangeText={setQuery} placeholder="Produkt, markë ose barkod" placeholderTextColor={palette.muted} style={styles.input} returnKeyType="search" />
        <Text style={styles.barcode}>▦</Text>
      </View>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.chips}>
        {categories.map((item) => <Pressable key={item} onPress={() => setCategory(item)} style={[styles.chip, category === item && styles.chipActive]} accessibilityRole="button" accessibilityState={{ selected: category === item }}><Text style={[styles.chipText, category === item && styles.chipTextActive]}>{item}</Text></Pressable>)}
      </ScrollView>
      <View style={styles.resultsHeader}><Text style={styles.resultsTitle}>{query ? 'Rezultatet' : 'Produkte të njohura'}</Text><Text style={styles.count}>{products.length} produkte</Text></View>
      {loading ? <ActivityIndicator style={styles.loading} color={palette.forest} /> : error ? <Text style={styles.error}>{error}</Text> : products.length ? <View style={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} />)}</View> : <View style={styles.empty}><Text style={styles.emptyIcon}>⌕</Text><Text style={styles.emptyTitle}>{catalog.length ? 'Nuk u gjet produkt' : 'Katalogu po plotësohet'}</Text><Text style={styles.emptyText}>{catalog.length ? 'Provo një emër, markë ose barkod tjetër.' : 'Produktet lokale do të shfaqen këtu pasi të shtohen.'}</Text></View>}
      <Text style={styles.disclaimer}>Çmimet publike shfaqen vetëm pasi të miratohen.</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas }, content: { padding: spacing.page, paddingBottom: 28 },
  kicker: { color: palette.leaf, fontSize: 10, letterSpacing: 1.6, fontWeight: '800', marginTop: 12 },
  title: { color: palette.ink, fontSize: 30, lineHeight: 34, fontWeight: '900', letterSpacing: -0.7, marginTop: 7, marginBottom: 18 },
  search: { height: 53, borderRadius: 16, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, flexDirection: 'row', alignItems: 'center', paddingHorizontal: 13 },
  searchIcon: { color: palette.muted, fontSize: 25, marginRight: 8 }, input: { flex: 1, color: palette.ink, fontSize: 13 }, barcode: { color: palette.forest, fontSize: 21 },
  chips: { gap: 8, paddingVertical: 16 }, chip: { borderRadius: 18, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, paddingHorizontal: 13, paddingVertical: 8 },
  chipActive: { backgroundColor: palette.forest, borderColor: palette.forest }, chipText: { color: palette.muted, fontSize: 11, fontWeight: '700' }, chipTextActive: { color: palette.white },
  resultsHeader: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }, resultsTitle: { color: palette.ink, fontSize: 17, fontWeight: '800' }, count: { color: palette.muted, fontSize: 11 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  empty: { backgroundColor: palette.white, padding: 28, alignItems: 'center', borderRadius: 20, marginTop: 15, borderWidth: 1, borderColor: palette.line }, emptyIcon: { color: palette.leaf, fontSize: 34 }, emptyTitle: { color: palette.ink, fontSize: 16, fontWeight: '800', marginTop: 7 }, emptyText: { color: palette.muted, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 5 },
  loading: { marginTop: 28 }, error: { color: palette.danger, fontSize: 12, lineHeight: 18, textAlign: 'center', marginTop: 16 }, disclaimer: { color: palette.muted, fontSize: 10, textAlign: 'center', marginTop: 14 },
});
