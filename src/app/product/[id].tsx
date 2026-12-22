import { Link, router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

import { ProductPhoto } from '../../components/product-photo';
import { useProducts } from '../../context/products';
import { useSavedProducts } from '../../context/saved-products';
import { getLowestPrice } from '../../data/products';
import { spacing, type Palette } from '../../design/tokens';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, loading, error } = useProducts();
  const { language, t, categoryName } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const product = products.find((item) => item.id === id);
  const { isSaved, toggleSaved } = useSavedProducts();

  if (!product && loading) return <View style={styles.stateScreen}><Text style={styles.stateText}>{t('Po ngarkohen produktet…', 'Loading products…')}</Text></View>;
  if (!product) return <View style={styles.stateScreen}><Text style={styles.stateTitle}>{t(error ?? 'Produkti nuk u gjet.', 'Product not found.')}</Text><Pressable onPress={() => router.back()} style={styles.backLink}><Text style={styles.backText}>{t('Kthehu prapa', 'Go back')}</Text></Pressable></View>;

  const lowest = getLowestPrice(product);
  const sortedPrices = [...product.prices].sort((a, b) => a.price - b.price);
  const highestPrice = sortedPrices[sortedPrices.length - 1];
  const lowestDiscount = lowest?.regularPrice && lowest.regularPrice > lowest.price
    ? Math.round((1 - lowest.price / lowest.regularPrice) * 100)
    : null;
  const formatValidUntil = (date: string) => new Date(`${date}T12:00:00`).toLocaleDateString(language === 'sq' ? 'sq-AL' : 'en-GB', { day: 'numeric', month: 'long' });

  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
      <View style={styles.topbar}>
        <Pressable onPress={() => router.back()} style={styles.iconButton} accessibilityRole="button" accessibilityLabel={t('Kthehu prapa', 'Go back')}>
          <SymbolView name={{ ios: 'chevron.left', android: 'arrow_back', web: 'arrow_back' }} tintColor={palette.ink} size={17} />
        </Pressable>
        <Text style={styles.topTitle}>{t('Detajet e produktit', 'Product details')}</Text>
        <Pressable onPress={() => toggleSaved(product.id)} style={styles.iconButton} accessibilityRole="button" accessibilityLabel={isSaved(product.id) ? t('Hiqe nga të ruajturat', 'Remove from saved') : t('Ruaje produktin', 'Save product')}>
          <SymbolView name={{ ios: isSaved(product.id) ? 'heart.fill' : 'heart', android: isSaved(product.id) ? 'favorite' : 'favorite_border', web: isSaved(product.id) ? 'favorite' : 'favorite_border' }} tintColor={isSaved(product.id) ? palette.danger : palette.ink} size={18} />
        </Pressable>
      </View>

      <ProductPhoto imageUrl={product.imageUrl} label={t(`Fotoja e ${product.name}`, `Photo of ${product.name}`)} variant="detail" />
      <View style={styles.productMeta}>
        {!!product.brand && <Text style={styles.brand}>{product.brand}</Text>}
        <Text style={styles.title}>{product.name}</Text>
        {!!product.description && <Text style={styles.description}>{product.description}</Text>}
        <View style={styles.detailRow}>
          <Text style={styles.detailPill}>{product.amount}</Text>
          <Text style={styles.detailPill}>{categoryName(product.category)}</Text>
        </View>
        {!!product.barcode && <Text style={styles.barcode}>{t('Barkodi', 'Barcode')} {product.barcode}</Text>}
      </View>

      {lowest ? (
        <View style={styles.lowestCard}>
          <View style={styles.lowestHeading}>
            <View style={styles.checkBadge}><SymbolView name={{ ios: 'checkmark', android: 'check', web: 'check' }} tintColor={palette.successInk} size={12} /></View>
            <Text style={styles.lowestLabel}>{t('ÇMIMI MË I ULËT I MIRATUAR', 'LOWEST APPROVED PRICE')}</Text>
          </View>
          <View style={styles.lowestRow}>
            <View style={styles.lowestCopy}>
              <Text style={styles.lowestStore}>{lowest.store}</Text>
              <Text style={styles.lowestLocation}>{lowest.area}</Text>
            </View>
            <View style={styles.lowestPrices}>
              <Text style={styles.lowestPrice}>€{lowest.price.toFixed(2)}</Text>
              {lowest.regularPrice && lowest.regularPrice > lowest.price && <View style={styles.previousPriceRow}>
                <Text style={styles.previousPrice}>{t('Ishte', 'Was')} €{lowest.regularPrice.toFixed(2)}</Text>
                {lowestDiscount !== null && <Text style={styles.discountBadge}>−{lowestDiscount}%</Text>}
              </View>}
            </View>
          </View>
          {lowest.validUntil
            ? <Text style={styles.updated}>{t('Oferta vlen deri më', 'Offer valid until')} {formatValidUntil(lowest.validUntil)}</Text>
            : <Text style={styles.updated}>{t('Raportuar', 'Reported')} {lowest.updated}</Text>}
        </View>
      ) : (
        <View style={styles.noPrices}>
          <View style={styles.noPriceIcon}><SymbolView name={{ ios: 'tag', android: 'sell', web: 'sell' }} tintColor={palette.forest} size={18} /></View>
          <Text style={styles.noPricesTitle}>{t('Ende s’ka çmime të miratuara', 'No approved prices yet')}</Text>
          <Text style={styles.noPricesText}>{t('Raporto çmimin që sheh në market. Ai publikohet pas verifikimit.', 'Report a price you see in a store. It will be published after verification.')}</Text>
        </View>
      )}

      <View style={styles.sectionHeading}>
        <View><Text style={styles.sectionTitle}>{t('Krahasimi në markete', 'Store comparison')}</Text><Text style={styles.sectionSubtitle}>{t('Nga çmimi më i ulët', 'Lowest price first')}</Text></View>
        <Text style={styles.shopCount}>{sortedPrices.length}</Text>
      </View>

      {sortedPrices.map((price, index) => (
        <View key={`${price.store}-${price.updated}-${price.price}`} style={[styles.priceCard, index === 0 && styles.bestPriceCard]}>
          <View style={styles.priceCardTop}>
            <View style={[styles.storeMark, index === 0 && styles.firstStoreMark]}><Text style={styles.storeMarkText}>{price.store.slice(0, 1).toUpperCase()}</Text></View>
            <View style={styles.storeDetails}>
              <Text numberOfLines={1} style={styles.storeName}>{price.store}</Text>
              <Text numberOfLines={1} style={styles.storeArea}>{price.area}</Text>
              {price.validUntil
                ? <Text style={styles.updated}>{t('Deri më', 'Until')} {formatValidUntil(price.validUntil)}</Text>
                : <Text style={styles.updated}>{price.updated}</Text>}
            </View>
            <View style={styles.priceValue}>
              {index === 0 && <Text style={styles.bestLabel}>{t('MË I LIRI', 'LOWEST')}</Text>}
              <Text style={[styles.shopPrice, index === 0 && styles.lowestShopPrice]}>€{price.price.toFixed(2)}</Text>
              {price.regularPrice && price.regularPrice > price.price && <Text style={styles.previousShopPrice}>{t('Ishte', 'Was')} €{price.regularPrice.toFixed(2)}</Text>}
            </View>
          </View>
          {highestPrice && highestPrice.price > 0 && <View style={styles.priceTrack}>
            <View style={[styles.priceBar, index === 0 && styles.bestPriceBar, { width: `${Math.max(22, (price.price / highestPrice.price) * 100)}%` }]} />
          </View>}
        </View>
      ))}
      <Link href={{ pathname: '/report/[id]', params: { id: product.id } }} asChild>
        <Pressable style={styles.reportButton} accessibilityRole="button">
          <SymbolView name={{ ios: 'plus', android: 'add', web: 'add' }} tintColor={palette.white} size={17} />
          <Text style={styles.reportButtonText}>{t('Raporto çmimin në market', 'Report a store price')}</Text>
        </Pressable>
      </Link>
      <Text style={styles.footerNote}>{t('Raportimet shfaqen pasi të shqyrtohen dhe miratohen.', 'Reports appear after they have been reviewed and approved.')}</Text>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas },
  content: { padding: spacing.page, paddingBottom: 34 },
  topbar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 4, marginBottom: 15 },
  iconButton: { height: 40, width: 40, borderRadius: 14, backgroundColor: palette.white, alignItems: 'center', justifyContent: 'center', borderColor: palette.line, borderWidth: 1 },
  topTitle: { color: palette.ink, fontSize: 13, fontWeight: '700' },
  productMeta: { marginTop: 1, marginBottom: 18 },
  brand: { color: palette.leaf, fontSize: 11, fontWeight: '700' },
  title: { color: palette.ink, fontSize: 25, lineHeight: 31, fontWeight: '800', letterSpacing: -0.4, marginTop: 4 },
  description: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 6 },
  detailRow: { flexDirection: 'row', gap: 7, marginTop: 10 },
  detailPill: { color: palette.muted, backgroundColor: palette.soft, paddingHorizontal: 9, paddingVertical: 6, borderRadius: 9, fontSize: 10, fontWeight: '600' },
  barcode: { color: palette.muted, fontSize: 10, marginTop: 10 },
  lowestCard: { backgroundColor: palette.night, borderColor: palette.line, borderWidth: 1, borderRadius: 23, padding: 17, marginBottom: 24 },
  lowestHeading: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  checkBadge: { width: 22, height: 22, borderRadius: 8, backgroundColor: palette.lime, alignItems: 'center', justifyContent: 'center' },
  lowestLabel: { color: palette.muted, fontSize: 9, fontWeight: '700', letterSpacing: 0.6 },
  lowestRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 13, gap: 8 },
  lowestCopy: { flex: 1 },
  lowestStore: { color: palette.ink, fontWeight: '800', fontSize: 16 },
  lowestLocation: { color: palette.muted, fontSize: 10, marginTop: 4 },
  lowestPrice: { color: palette.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.5 },
  lowestPrices: { alignItems: 'flex-end' },
  previousPriceRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 2 },
  previousPrice: { color: palette.muted, fontSize: 10, textDecorationLine: 'line-through' },
  discountBadge: { color: palette.successInk, backgroundColor: palette.success, paddingHorizontal: 6, paddingVertical: 3, borderRadius: 7, fontSize: 9, fontWeight: '900' },
  updated: { color: palette.muted, fontSize: 9, marginTop: 4 },
  noPrices: { padding: 16, borderRadius: 18, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, marginBottom: 23 },
  noPriceIcon: { width: 38, height: 38, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center', marginBottom: 10 },
  noPricesTitle: { color: palette.ink, fontSize: 13, fontWeight: '800' },
  noPricesText: { color: palette.muted, fontSize: 11, lineHeight: 17, marginTop: 5 },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 11 },
  sectionTitle: { color: palette.ink, fontSize: 15, fontWeight: '800' },
  sectionSubtitle: { color: palette.muted, fontSize: 10, marginTop: 3 },
  shopCount: { color: palette.forest, backgroundColor: palette.soft, borderRadius: 10, paddingHorizontal: 9, paddingVertical: 6, fontSize: 10, fontWeight: '800' },
  priceCard: { backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 18, padding: 12, marginBottom: 8 },
  bestPriceCard: { borderColor: palette.leaf, backgroundColor: palette.soft },
  priceCardTop: { flexDirection: 'row', alignItems: 'center' },
  storeMark: { width: 39, height: 39, borderRadius: 13, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  firstStoreMark: { backgroundColor: palette.lime },
  storeMarkText: { color: palette.successInk, fontWeight: '800', fontSize: 15 },
  storeDetails: { flex: 1, marginLeft: 11, marginRight: 8 },
  storeName: { color: palette.ink, fontSize: 12, fontWeight: '700' },
  storeArea: { color: palette.muted, fontSize: 10, marginTop: 3 },
  priceValue: { alignItems: 'flex-end' },
  bestLabel: { color: palette.leaf, fontSize: 7, letterSpacing: 0.5, fontWeight: '900', marginBottom: 3 },
  shopPrice: { color: palette.ink, fontWeight: '800', fontSize: 15 },
  previousShopPrice: { color: palette.muted, fontSize: 9, textDecorationLine: 'line-through', marginTop: 2 },
  lowestShopPrice: { color: palette.forest },
  priceTrack: { height: 4, backgroundColor: palette.line, borderRadius: 2, marginTop: 11, overflow: 'hidden' },
  priceBar: { height: 4, backgroundColor: palette.muted, borderRadius: 2 },
  bestPriceBar: { backgroundColor: palette.leaf },
  reportButton: { alignItems: 'center', justifyContent: 'center', flexDirection: 'row', gap: 8, minHeight: 49, borderRadius: 15, backgroundColor: palette.accent, marginTop: 18 },
  reportButtonText: { color: palette.white, fontSize: 12, fontWeight: '800' },
  footerNote: { color: palette.muted, fontSize: 9, lineHeight: 14, textAlign: 'center', marginTop: 10 },
  stateScreen: { flex: 1, backgroundColor: palette.canvas, alignItems: 'center', justifyContent: 'center', padding: 24 },
  stateTitle: { color: palette.ink, fontSize: 15, fontWeight: '700', textAlign: 'center' },
  stateText: { color: palette.muted, fontSize: 13 },
  backLink: { marginTop: 12, padding: 10 },
  backText: { color: palette.forest, fontWeight: '700' },
}); }
