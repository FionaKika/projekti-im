
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import * as Location from 'expo-location';
import { router, useLocalSearchParams } from 'expo-router';
import { SymbolView } from 'expo-symbols';
import { useMemo, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useProducts } from '../../context/products';
import { ProductPhoto } from '../../components/product-photo';
import { spacing, type Palette } from '../../design/tokens';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import { useLanguage } from '../../context/language';
import { useTheme } from '../../context/theme';

export default function ReportPriceScreen() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const { id } = useLocalSearchParams<{ id: string }>();
  const { products, loading, error } = useProducts();
  const { t } = useLanguage();
  const product = products.find((item) => item.id === id);

  const cameraRef = useRef<CameraView>(null);
  const [cameraPermission, requestCameraPermission] = useCameraPermissions();
  const [showCamera, setShowCamera] = useState(false);
  const [price, setPrice] = useState('');
  const [store, setStore] = useState('');
  const [photoUri, setPhotoUri] = useState<string | null>(null);
  const [coordinates, setCoordinates] = useState<{
    latitude: number;
    longitude: number;
  } | null>(null);
  const [gettingLocation, setGettingLocation] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [messageIsError, setMessageIsError] = useState(false);

  async function addLocation() {
    setGettingLocation(true);
    setMessage(null);

    try {
      const permission =
        await Location.requestForegroundPermissionsAsync();

      if (!permission.granted) {
        throw new Error(t('Lejo vendndodhjen për të shtuar dyqanin pranë teje.', 'Allow location access to add the nearby store.'));
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });

      setCoordinates({
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      });
    } catch (error) {
      setMessage(
        error instanceof Error
          ? error.message
          : t('Nuk u mor vendndodhja.', 'Could not get your location.')
      );
      setMessageIsError(true);
    } finally {
      setGettingLocation(false);
    }
  }

  async function openCamera() {
    if (!cameraPermission?.granted) {
      const result = await requestCameraPermission();

      if (!result.granted) {
        setMessage(t('Lejo kamerën për të fotografuar dëshminë.', 'Allow camera access to photograph the evidence.'));
        setMessageIsError(true);
        return;
      }
    }

    setShowCamera(true);
  }

  async function capturePhoto() {
    const photo = await cameraRef.current?.takePictureAsync({
      quality: 0.7,
    });

    if (photo?.uri) {
      setPhotoUri(photo.uri);
      setShowCamera(false);
    }
  }

  async function submitReport() {
    if (!product) return;

    const numericPrice = Number(price.replace(',', '.'));

    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setMessage(t('Shkruaj një çmim të vlefshëm.', 'Enter a valid price.'));
      setMessageIsError(true);
      return;
    }

    if (!store.trim()) {
      setMessage(t('Shkruaj emrin e dyqanit.', 'Enter the store name.'));
      setMessageIsError(true);
      return;
    }

    if (!coordinates) {
      setMessage(t('Shto vendndodhjen e dyqanit për të vazhduar.', 'Add the store location to continue.'));
      setMessageIsError(true);
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setMessage(
        t('Raportimi online nuk është lidhur ende. Kontrollo konfigurimin e Supabase.', 'Online reporting is not connected yet. Check the Supabase configuration.')
      );
      setMessageIsError(true);
      return;
    }

    setSubmitting(true);
    setMessage(null);

    try {
      // Merr përdoruesin aktual
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError) throw authError;

      if (!user) {
        throw new Error(t('Nuk je e kyçur në Supabase.', 'You are not signed in to Supabase.'));
      }

      let evidencePath: string | null = null;

      if (photoUri) {
        // Përgatit dhe ruaj fotografinë vetëm nëse përdoruesi e ka bërë.
        const photoResponse = await fetch(photoUri);
        const photoBlob = await photoResponse.blob();
        const jpegBlob = new Blob([photoBlob], { type: 'image/jpeg' });
        const filePath = `${user.id}/pending/${Date.now()}-${product.id}.jpg`;

        const { data: uploadedPhoto, error: uploadError } = await supabase.storage
          .from('price-evidence')
          .upload(filePath, jpegBlob, {
            contentType: 'image/jpeg',
            upsert: false,
          });

        if (uploadError) {
          throw new Error('GABIM FOTO: ' + uploadError.message);
        }

        evidencePath = uploadedPhoto.path;
      }

      // Ruaj raportin dhe pronarin e tij në Supabase
      const { error: insertError } = await supabase
        .from('price_reports')
        .insert({
          product_id: product.id,
          pronari_id: user.id,
          store_name: store.trim(),
          price: numericPrice,
          latitude: coordinates.latitude,
          longitude: coordinates.longitude,
          evidence_path: evidencePath,
          status: 'pending',
        });

      if (insertError) {
        throw new Error('GABIM RAPORTI: ' + insertError.message);
      }

      setMessage(
        t('Raportimi u dërgua për verifikim. Faleminderit që ndihmon komunitetin!', 'Your report was sent for review. Thanks for helping the community!')
      );
      setMessageIsError(false);
    } catch (error) {
      setMessage(
        error instanceof Error
          ? `Raportimi dështoi: ${error.message}`
          : t('Raportimi dështoi. Provo përsëri.', 'The report failed. Please try again.')
      );
      setMessageIsError(true);
    } finally {
      setSubmitting(false);
    }
  }

  if (!product) {
    return (
      <View style={styles.notFound}>
        <Text style={styles.title}>
          {loading
            ? t('Po ngarkohen produktet…', 'Loading products…')
            : t(error ?? 'Produkti nuk u gjet.', 'Product not found.')}
        </Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={styles.page}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Pressable onPress={() => router.back()}>
        <Text style={styles.back}>‹  {t('Kthehu te krahasimi', 'Back to comparison')}</Text>
      </Pressable>

      <Text style={styles.kicker}>{t('KONTRIBUO', 'CONTRIBUTE')}</Text>
      <Text style={styles.title}>{t('Raporto një çmim', 'Report a price')}</Text>
      <Text style={styles.subtitle}>
        {t('Shto çmimin që pe në dyqan. Raportimet publikohen pasi të verifikohen.', 'Add the price you saw in the store. Reports are published after verification.')}
      </Text>

      <View style={styles.product}>
        <ProductPhoto imageUrl={product.imageUrl} label={t(`Fotoja e ${product.name}`, `Photo of ${product.name}`)} variant="small" />
        <View>
          <Text style={styles.productName}>{product.name}</Text>
          <Text style={styles.productBrand}>
            {product.brand} · {product.amount}
          </Text>
        </View>
      </View>

      <Text style={styles.label}>{t('ÇMIMI NË DYQAN', 'STORE PRICE')}</Text>
      <View style={styles.inputWrap}>
        <Text style={styles.currency}>€</Text>
        <TextInput
          value={price}
          onChangeText={setPrice}
          keyboardType="decimal-pad"
          placeholder="0.00"
        placeholderTextColor={palette.muted}
          style={styles.priceInput}
        />
      </View>

      <Text style={styles.label}>{t('EMRI I DYQANIT', 'STORE NAME')}</Text>
      <TextInput
        value={store}
        onChangeText={setStore}
        placeholder={t('p.sh. Viva Fresh', 'e.g. Viva Fresh')}
          placeholderTextColor={palette.muted}
        style={styles.textInput}
      />

      <Text style={styles.label}>{t('FOTOGRAFIA E ETIKETËS (OPSIONALE)', 'SHELF LABEL PHOTO (OPTIONAL)')}</Text>

      {photoUri ? (
        <View style={styles.photoPreview}>
          <Image
            source={{ uri: photoUri }}
            contentFit="cover"
            style={styles.photo}
          />
          <Pressable
            onPress={() => setPhotoUri(null)}
            style={styles.removePhoto}
          >
            <Text style={styles.removeText}>{t('Hiqe foton', 'Remove photo')}</Text>
          </Pressable>
        </View>
      ) : showCamera ? (
        <View style={styles.cameraWrap}>
          <CameraView
            ref={cameraRef}
            style={styles.camera}
            facing="back"
            mode="picture"
          />
          <Pressable
            onPress={() => void capturePhoto()}
            style={styles.capture}
          >
            <View style={styles.captureInner} />
          </Pressable>
        </View>
      ) : (
        <Pressable
          onPress={() => void openCamera()}
          style={styles.photoButton}
        >
          <View style={styles.photoIconCircle}><SymbolView name={{ ios: 'camera', android: 'photo_camera', web: 'photo_camera' }} tintColor={palette.forest} size={20} /></View>
          <Text style={styles.photoTitle}>{t('Shto fotografi', 'Add a photo')}</Text>
          <Text style={styles.photoHint}>
            {t('Mund ta shtosh për të ndihmuar verifikimin.', 'You can add one to help with verification.')}
          </Text>
        </Pressable>
      )}

      <Text style={styles.label}>{t('VENDNDODHJA E DYQANIT', 'STORE LOCATION')}</Text>

      <Pressable
        onPress={() => void addLocation()}
        style={styles.locationButton}
      >
        {gettingLocation ? (
          <ActivityIndicator color={palette.forest} />
        ) : (
          <View style={styles.locationIcon}>
            <SymbolView name={{ ios: coordinates ? 'checkmark' : 'location', android: coordinates ? 'check' : 'location_on', web: coordinates ? 'check' : 'location_on' }} tintColor={palette.forest} size={18} />
          </View>
        )}

        <View style={styles.locationCopy}>
          <Text style={styles.locationTitle}>
            {coordinates
              ? t('Vendndodhja u shtua', 'Location added')
              : t('Shto vendndodhjen', 'Add location')}
          </Text>
          <Text style={styles.locationHint}>
            {coordinates
              ? `${coordinates.latitude.toFixed(4)}, ${coordinates.longitude.toFixed(4)}`
              : t('GPS aktivizohet vetëm kur e kërkon ti.', 'GPS is used only when you request it.')}
          </Text>
        </View>

        <SymbolView name={{ ios: 'chevron.right', android: 'chevron_right', web: 'chevron_right' }} tintColor={palette.muted} size={15} />
      </Pressable>

      {message && (
        <Text
          accessibilityRole="alert"
          style={[
            styles.message,
            messageIsError && styles.error,
          ]}
        >
          {message}
        </Text>
      )}

      <Pressable
        disabled={submitting}
        onPress={() => void submitReport()}
        style={[
          styles.submit,
          submitting && styles.submitDisabled,
        ]}
      >
        {submitting ? (
          <ActivityIndicator color={palette.white} />
        ) : (
          <Text style={styles.submitText}>
            {t('Dërgo për verifikim', 'Submit for review')}
          </Text>
        )}
      </Pressable>

      <Text style={styles.privacy}>
        {t('Raportimi yt shfaqet publikisht vetëm pasi të miratohet.', 'Your report is shown publicly only after it is approved.')}
      </Text>
    </ScrollView>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: palette.canvas,
  },
  content: {
    padding: spacing.page,
    paddingTop: 22,
    paddingBottom: 34,
  },
  back: {
    color: palette.forest,
    fontSize: 12,
    fontWeight: '700',
    marginBottom: 18,
  },
  kicker: {
    color: palette.leaf,
    fontSize: 10,
    letterSpacing: 1.5,
    fontWeight: '900',
  },
  title: {
    color: palette.ink,
    fontSize: 26,
    fontWeight: '800',
    marginTop: 6,
  },
  subtitle: {
    color: palette.muted,
    fontSize: 12,
    lineHeight: 18,
    marginTop: 6,
    marginBottom: 17,
  },
  product: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: palette.white,
    padding: 12,
    borderRadius: 17,
    borderColor: palette.line,
    borderWidth: 1,
    marginBottom: 21,
  },
  productName: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  productBrand: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 3,
  },
  label: {
    color: palette.ink,
    fontSize: 10,
    letterSpacing: 0.3,
    fontWeight: '700',
    marginBottom: 7,
    marginTop: 13,
  },
  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 54,
    paddingHorizontal: 14,
    backgroundColor: palette.white,
    borderRadius: 15,
    borderColor: palette.line,
    borderWidth: 1,
  },
  currency: {
    color: palette.forest,
    fontSize: 19,
    fontWeight: '800',
    marginRight: 8,
  },
  priceInput: {
    flex: 1,
    color: palette.ink,
    fontSize: 18,
    fontWeight: '800',
  },
  textInput: {
    height: 51,
    paddingHorizontal: 14,
    color: palette.ink,
    backgroundColor: palette.white,
    borderRadius: 15,
    borderColor: palette.line,
    borderWidth: 1,
    fontSize: 13,
  },
  photoButton: {
    height: 128,
    borderRadius: 17,
    borderColor: palette.line,
    borderWidth: 1,
    borderStyle: 'solid',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: palette.white,
  },
  photoIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: palette.soft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoTitle: {
    color: palette.ink,
    fontSize: 12,
    fontWeight: '800',
    marginTop: 5,
  },
  photoHint: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 4,
  },
  cameraWrap: {
    height: 220,
    overflow: 'hidden',
    borderRadius: 16,
    backgroundColor: palette.night,
  },
  camera: {
    flex: 1,
  },
  capture: {
    position: 'absolute',
    alignSelf: 'center',
    bottom: 12,
    width: 54,
    height: 54,
    borderRadius: 28,
    borderWidth: 4,
    borderColor: palette.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  captureInner: {
    width: 37,
    height: 37,
    borderRadius: 20,
    backgroundColor: palette.white,
  },
  photoPreview: {
    height: 160,
    borderRadius: 16,
    overflow: 'hidden',
  },
  photo: {
    width: '100%',
    height: '100%',
  },
  removePhoto: {
    position: 'absolute',
    top: 9,
    right: 9,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
    backgroundColor: palette.surfaceRaised,
  },
  removeText: {
    color: palette.ink,
    fontSize: 10,
    fontWeight: '800',
  },
  locationButton: {
    minHeight: 68,
    borderRadius: 16,
    backgroundColor: palette.white,
    borderColor: palette.line,
    borderWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },
  locationIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: palette.soft,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  locationCopy: {
    flex: 1,
  },
  locationTitle: {
    color: palette.ink,
    fontSize: 12,
    fontWeight: '800',
  },
  locationHint: {
    color: palette.muted,
    fontSize: 10,
    marginTop: 4,
  },
  message: {
    color: palette.success,
    backgroundColor: palette.soft,
    padding: 11,
    borderRadius: 12,
    fontSize: 11,
    lineHeight: 17,
    marginTop: 13,
  },
  error: {
    color: palette.danger,
    backgroundColor: palette.peach,
  },
  submit: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 51,
    borderRadius: 15,
    backgroundColor: palette.accent,
    marginTop: 16,
  },
  submitDisabled: {
    opacity: 0.6,
  },
  submitText: {
    color: palette.white,
    fontSize: 13,
    fontWeight: '800',
  },
  privacy: {
    color: palette.muted,
    fontSize: 9,
    textAlign: 'center',
    marginTop: 10,
  },
  notFound: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
}); }
