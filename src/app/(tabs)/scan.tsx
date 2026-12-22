import { CameraView, useCameraPermissions } from 'expo-camera';
import { Link, router, useFocusEffect } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useProducts } from '../../context/products';
import { spacing, type Palette } from '../../design/tokens';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function ScanScreen() {
  const { products, loading, error } = useProducts();
  const { t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const [permission, requestPermission] = useCameraPermissions();
  const [focused, setFocused] = useState(false);
  const [scanned, setScanned] = useState(false);
  const [notFound, setNotFound] = useState<string | null>(null);

  useFocusEffect(useCallback(() => {
    setFocused(true);
    return () => setFocused(false);
  }, []));

  const onBarcodeScanned = ({ data }: { data: string }) => {
    if (scanned) return;
    setScanned(true);
    const product = products.find((item) => item.barcode === data);
    if (product) router.push({ pathname: '/product/[id]', params: { id: product.id } });
    else setNotFound(data);
  };

  return (
    <View style={styles.page}>
      <View style={styles.header}>
        <Text style={styles.kicker}>{t('SKANERI', 'SCANNER')}</Text>
        <Text style={styles.title}>{t('Skano produktin', 'Scan a product')}</Text>
        <Text style={styles.subtitle}>{t('Drejto kamerën te barkodi për të parë çmimet e miratuara.', 'Point your camera at the barcode to see approved prices.')}</Text>
      </View>

      {!permission ? (
        <View style={styles.permission}><ActivityIndicator color={palette.forest} /></View>
      ) : !permission.granted ? (
        <View style={styles.permission}>
          <View style={styles.permissionIcon}><SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={28} /></View>
          <Text style={styles.permissionTitle}>{t('Lejo përdorimin e kamerës', 'Allow camera access')}</Text>
          <Text style={styles.permissionText}>{t('Kamera hapet vetëm për skanimin që nise ti.', 'The camera opens only for the scan you started.')}</Text>
          <Pressable onPress={requestPermission} style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryText}>{t('Lejo kamerën', 'Allow camera')}</Text>
          </Pressable>
        </View>
      ) : focused ? (
        <View style={styles.cameraWrap}>
          <CameraView
            style={styles.camera}
            facing="back"
            barcodeScannerSettings={{ barcodeTypes: ['ean13', 'ean8', 'upc_a', 'upc_e', 'code128'] }}
            onBarcodeScanned={scanned ? undefined : onBarcodeScanned}
          />
          {!scanned && <View pointerEvents="none" style={styles.cameraOverlay}>
            <View style={styles.scanFrame}><View style={styles.scanLine} /></View>
            <Text style={styles.cameraHint}>{t('Vendose barkodin në kornizë', 'Place the barcode inside the frame')}</Text>
          </View>}
          {scanned && notFound && <View style={styles.result}>
            <View style={styles.resultIcon}><SymbolView name={{ ios: 'barcode', android: 'barcode', web: 'barcode' }} tintColor={palette.forest} size={20} /></View>
            <View style={styles.resultCopy}>
              <Text style={styles.resultTitle}>{t('Produkti nuk është në katalog', 'Product not in the catalog')}</Text>
              <Text style={styles.resultText}>{t(`Barkodi ${notFound} nuk njihet ende nga Pricely.`, `Pricely does not recognize barcode ${notFound} yet.`)}</Text>
            </View>
            <Pressable onPress={() => { setScanned(false); setNotFound(null); }} style={styles.retryButton} accessibilityRole="button" accessibilityLabel={t('Skano përsëri', 'Scan again')}>
              <SymbolView name={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }} tintColor={palette.forest} size={18} />
            </Pressable>
          </View>}
        </View>
      ) : (
        <View style={styles.cameraPaused}>
          <SymbolView name={{ ios: 'pause.circle', android: 'pause_circle', web: 'pause_circle' }} tintColor={palette.ink} size={32} />
          <Text style={styles.pausedText}>{t('Skaneri ndalet kur largohesh nga kjo faqe.', 'The scanner pauses when you leave this screen.')}</Text>
        </View>
      )}

      <Link href="/(tabs)/search" asChild>
        <Pressable style={styles.footer} accessibilityRole="button">
          <View style={styles.footerIcon}><SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.forest} size={18} /></View>
          <View style={styles.footerCopy}>
            <Text style={styles.footerTitle}>{t('Kërko pa skanim', 'Search without scanning')}</Text>
            <Text style={styles.footerText}>{t('Gjej produktin me emër, markë ose barkod.', 'Find a product by name, brand or barcode.')}</Text>
          </View>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={15} />
        </Pressable>
      </Link>
      <Text style={[styles.disclaimer, error && styles.error]}>{loading ? t('Po lexohet katalogu…', 'Loading catalog…') : error ? t('Katalogu nuk u ngarkua.', 'Could not load the catalog.') : t('Skanimi kërkon që produkti të jetë në katalog.', 'The product must be in the catalog to scan it.')}</Text>
    </View>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas, paddingHorizontal: spacing.page, paddingTop: 20, paddingBottom: 9 },
  header: { marginBottom: 16 },
  kicker: { color: palette.leaf, fontSize: 9, fontWeight: '900', letterSpacing: 1.6 },
  title: { color: palette.ink, fontSize: 29, fontWeight: '900', letterSpacing: -0.7, marginTop: 5 },
  subtitle: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  permission: { flex: 1, borderRadius: 25, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, alignItems: 'center', justifyContent: 'center', padding: 26 },
  permissionIcon: { width: 64, height: 64, borderRadius: 21, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  permissionTitle: { color: palette.ink, fontSize: 17, fontWeight: '900', marginTop: 15 },
  permissionText: { color: palette.muted, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 6, maxWidth: 250 },
  primaryButton: { backgroundColor: palette.accent, borderRadius: 15, paddingHorizontal: 21, paddingVertical: 13, marginTop: 18 },
  primaryText: { color: palette.white, fontSize: 12, fontWeight: '800' },
  cameraWrap: { flex: 1, overflow: 'hidden', borderRadius: 27, backgroundColor: palette.night },
  camera: { flex: 1 },
  cameraOverlay: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  scanFrame: { width: '78%', height: 160, borderColor: palette.lime, borderWidth: 2, borderRadius: 21, justifyContent: 'center', overflow: 'hidden' },
  scanLine: { height: 2, backgroundColor: palette.lime, opacity: 0.9 },
  cameraHint: { color: '#FFFFFF', fontSize: 12, fontWeight: '700', marginTop: 17, textShadowColor: '#000000', textShadowRadius: 6 },
  result: { position: 'absolute', left: 12, right: 12, bottom: 12, borderRadius: 17, backgroundColor: palette.white, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 10 },
  resultIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  resultCopy: { flex: 1 },
  resultTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  resultText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  retryButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  cameraPaused: { flex: 1, borderRadius: 22, backgroundColor: palette.night, alignItems: 'center', justifyContent: 'center', padding: 25 },
  pausedText: { color: palette.ink, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 11 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 13, padding: 14, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 19 },
  footerIcon: { width: 37, height: 37, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  footerCopy: { flex: 1 },
  footerTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  footerText: { color: palette.muted, fontSize: 10, marginTop: 3 },
  disclaimer: { color: palette.muted, textAlign: 'center', fontSize: 9, lineHeight: 14, marginTop: 8 },
  error: { color: palette.danger },
}); }
