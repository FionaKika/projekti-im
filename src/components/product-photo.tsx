import { Image } from 'expo-image';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { palette } from '../design/tokens';

type ProductPhotoProps = {
  imageUrl: string | null;
  label: string;
  variant?: 'card' | 'detail' | 'small';
};

export function ProductPhoto({ imageUrl, label, variant = 'card' }: ProductPhotoProps) {
  const [imageFailed, setImageFailed] = useState(false);
  const canShowImage = Boolean(imageUrl) && !imageFailed;

  return (
    <View
      accessibilityLabel={canShowImage ? label : `Fotoja e ${label} nuk është shtuar ende.`}
      accessibilityRole="image"
      style={[styles.frame, styles[variant]]}
    >
      {canShowImage && imageUrl ? (
        <Image
          source={{ uri: imageUrl }}
          contentFit="contain"
          transition={180}
          cachePolicy="disk"
          accessibilityLabel={label}
          style={styles.image}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <View style={styles.empty}>
          <View style={styles.photoMark}>
            <View style={styles.photoLens} />
          </View>
          {variant !== 'small' && <Text style={styles.emptyText}>Fotoja reale do të shtohet</Text>}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { height: 142, width: '100%', marginBottom: 12 },
  detail: { height: 260, width: '100%', marginBottom: 20, borderRadius: 23, backgroundColor: '#FFFFFF' },
  small: { width: 58, height: 58, borderRadius: 15, flexShrink: 0 },
  image: { width: '100%', height: '100%' },
  empty: { alignItems: 'center', justifyContent: 'center', padding: 12 },
  photoMark: {
    width: 32,
    height: 25,
    borderWidth: 1.5,
    borderColor: '#C8D2CA',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  photoLens: { width: 9, height: 9, borderWidth: 1.5, borderColor: '#95A69A', borderRadius: 5 },
  emptyText: { color: palette.muted, fontSize: 10, textAlign: 'center' },
});
