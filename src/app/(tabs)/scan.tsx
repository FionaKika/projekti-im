import { CameraView, useCameraPermissions } from 'expo-camera';
import { Link, router, useFocusEffect } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useCallback, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';

import { useProducts } from '../../context/products';
import { palette, spacing } from '../../design/tokens';

export default function ScanScreen() {
  const { products, loading, error } = useProducts();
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
        <Text style={styles.kicker}>SKANERI</Text>
        <Text style={styles.title}>Skano produktin</Text>
        <Text style={styles.subtitle}>Drejto kamerën te barkodi për të parë çmimet e miratuara.</Text>
      </View>

      {!permission ? (
        <View style={styles.permission}><ActivityIndicator color={palette.forest} /></View>
      ) : !permission.granted ? (
        <View style={styles.permission}>
          <View style={styles.permissionIcon}><SymbolView name={{ ios: 'barcode.viewfinder', android: 'qr_code_scanner', web: 'qr_code_scanner' }} tintColor={palette.forest} size={28} /></View>
          <Text style={styles.permissionTitle}>Lejo përdorimin e kamerës</Text>
          <Text style={styles.permissionText}>Kamera hapet vetëm për skanimin që nise ti.</Text>
          <Pressable onPress={requestPermission} style={styles.primaryButton} accessibilityRole="button">
            <Text style={styles.primaryText}>Lejo kamerën</Text>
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
            <Text style={styles.cameraHint}>Vendose barkodin në kornizë</Text>
          </View>}
          {scanned && notFound && <View style={styles.result}>
            <View style={styles.resultIcon}><SymbolView name={{ ios: 'barcode', android: 'barcode', web: 'barcode' }} tintColor={palette.forest} size={20} /></View>
            <View style={styles.resultCopy}>
              <Text style={styles.resultTitle}>Produkti nuk është në katalog</Text>
              <Text style={styles.resultText}>Barkodi {notFound} nuk njihet ende nga Pricely.</Text>
            </View>
            <Pressable onPress={() => { setScanned(false); setNotFound(null); }} style={styles.retryButton} accessibilityRole="button" accessibilityLabel="Skano përsëri">
              <SymbolView name={{ ios: 'arrow.clockwise', android: 'refresh', web: 'refresh' }} tintColor={palette.forest} size={18} />
            </Pressable>
          </View>}
        </View>
      ) : (
        <View style={styles.cameraPaused}>
          <SymbolView name={{ ios: 'pause.circle', android: 'pause_circle', web: 'pause_circle' }} tintColor={palette.white} size={32} />
          <Text style={styles.pausedText}>Skaneri ndalet kur largohesh nga kjo faqe.</Text>
        </View>
      )}

      <Link href="/(tabs)/search" asChild>
        <Pressable style={styles.footer} accessibilityRole="button">
          <View style={styles.footerIcon}><SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} tintColor={palette.forest} size={18} /></View>
          <View style={styles.footerCopy}>
            <Text style={styles.footerTitle}>Kërko pa skanim</Text>
            <Text style={styles.footerText}>Gjej produktin me emër, markë ose barkod.</Text>
          </View>
          <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={15} />
        </Pressable>
      </Link>
      <Text style={[styles.disclaimer, error && styles.error]}>{loading ? 'Po lexohet katalogu…' : error ?? 'Skanimi kërkon që produkti të jetë në katalog.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: palette.canvas, paddingHorizontal: spacing.page, paddingTop: 18, paddingBottom: 9 },
  header: { marginBottom: 15 },
  kicker: { color: palette.leaf, fontSize: 10, fontWeight: '800', letterSpacing: 1.5 },
  title: { color: palette.ink, fontSize: 27, fontWeight: '800', letterSpacing: -0.4, marginTop: 5 },
  subtitle: { color: palette.muted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  permission: { flex: 1, borderRadius: 22, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, alignItems: 'center', justifyContent: 'center', padding: 26 },
  permissionIcon: { width: 60, height: 60, borderRadius: 20, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  permissionTitle: { color: palette.ink, fontSize: 17, fontWeight: '800', marginTop: 15 },
  permissionText: { color: palette.muted, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 6, maxWidth: 250 },
  primaryButton: { backgroundColor: palette.forest, borderRadius: 13, paddingHorizontal: 20, paddingVertical: 12, marginTop: 18 },
  primaryText: { color: palette.white, fontSize: 12, fontWeight: '800' },
  cameraWrap: { flex: 1, overflow: 'hidden', borderRadius: 23, backgroundColor: '#102018' },
  camera: { flex: 1 },
  cameraOverlay: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
  scanFrame: { width: '78%', height: 160, borderColor: palette.lime, borderWidth: 2, borderRadius: 19, justifyContent: 'center', overflow: 'hidden' },
  scanLine: { height: 2, backgroundColor: palette.lime, opacity: 0.9 },
  cameraHint: { color: palette.white, fontSize: 12, fontWeight: '700', marginTop: 17, textShadowColor: '#000000', textShadowRadius: 6 },
  result: { position: 'absolute', left: 12, right: 12, bottom: 12, borderRadius: 17, backgroundColor: palette.white, padding: 13, flexDirection: 'row', alignItems: 'center', gap: 10 },
  resultIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  resultCopy: { flex: 1 },
  resultTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  resultText: { color: palette.muted, fontSize: 10, lineHeight: 15, marginTop: 3 },
  retryButton: { width: 36, height: 36, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  cameraPaused: { flex: 1, borderRadius: 22, backgroundColor: palette.forest, alignItems: 'center', justifyContent: 'center', padding: 25 },
  pausedText: { color: palette.white, textAlign: 'center', fontSize: 12, lineHeight: 18, marginTop: 11 },
  footer: { flexDirection: 'row', alignItems: 'center', gap: 11, marginTop: 13, padding: 13, backgroundColor: palette.white, borderColor: palette.line, borderWidth: 1, borderRadius: 16 },
  footerIcon: { width: 37, height: 37, borderRadius: 12, backgroundColor: palette.soft, alignItems: 'center', justifyContent: 'center' },
  footerCopy: { flex: 1 },
  footerTitle: { color: palette.ink, fontSize: 12, fontWeight: '800' },
  footerText: { color: palette.muted, fontSize: 10, marginTop: 3 },
  disclaimer: { color: palette.muted, textAlign: 'center', fontSize: 9, lineHeight: 14, marginTop: 8 },
  error: { color: palette.danger },
});
