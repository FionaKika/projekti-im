import { Image } from 'expo-image';
import { useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '../context/theme';
import { type Palette } from '../design/tokens';
import { useLanguage } from '../context/language';

type ProductPhotoProps = {
  imageUrl: string | null;
  label: string;
  variant?: 'card' | 'detail' | 'small';
};

export function ProductPhoto({ imageUrl, label, variant = 'card' }: ProductPhotoProps) {
  const { t } = useLanguage();
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const canShowImage = Boolean(imageUrl) && failedUrl !== imageUrl;

  return (
    <View
      accessibilityLabel={canShowImage ? label : t(`${label} nuk është shtuar ende.`, `${label} has not been added yet.`)}
      accessibilityRole="image"
      style={[styles.frame, styles[variant]]}
    >
      {canShowImage && imageUrl ? (
        <Image
          source={imageUrl === 'asset:ibudget-fusilli-gomiti-400g'
            ? require('../../assets/images/ibudget-fusilli-gomiti-400g.png')
            : { uri: imageUrl }}
          contentFit="contain"
          transition={180}
          cachePolicy="disk"
          accessibilityLabel={label}
          style={styles.image}
          onError={() => setFailedUrl(imageUrl)}
        />
      ) : (
        <View style={styles.empty}>
          <View style={styles.photoMark}>
            <View style={styles.photoLens} />
          </View>
        </View>
      )}
    </View>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: palette.soft,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: { height: 142, width: '100%', marginBottom: 12, borderRadius: 17 },
  detail: { height: 260, width: '100%', marginBottom: 20, borderRadius: 25, backgroundColor: '#FFFFFF' },
  small: { width: 58, height: 58, borderRadius: 15, flexShrink: 0, backgroundColor: palette.soft },
  image: { width: '100%', height: '100%' },
  empty: { alignItems: 'center', justifyContent: 'center', padding: 12, width: '100%', height: '100%' },
  photoMark: {
    width: 48,
    height: 48,
    borderWidth: 1,
    borderColor: palette.line,
    borderRadius: 17,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  photoLens: { width: 17, height: 17, borderWidth: 2, borderColor: palette.leaf, borderRadius: 9 },
}); }
