import { StyleSheet, Text, View } from 'react-native';
import { useMemo } from 'react';
import { useTheme } from '../context/theme';
import { type Palette } from '../design/tokens';

export default function MesazhiIm() {
  const { palette } = useTheme();
  const styles = useMemo(() => createStyles(palette), [palette]);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>
        Ky është komponenti im i parë në React Native!
      </Text>
    </View>
  );
}

function createStyles(palette: Palette) { return StyleSheet.create({
  container: {
    backgroundColor: palette.night,
    padding: 16,
    borderRadius: 16,
    marginTop: 16,
  },
  text: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: 'bold',
  },
}); }
