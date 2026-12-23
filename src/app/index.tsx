import { Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';

import { useSesioni } from '../lib/sesioni';
import { useTheme } from '../context/theme';

export default function Index() {
  const { perdoruesi, dukeLexuar } = useSesioni();
  const { palette } = useTheme();

  if (dukeLexuar) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.canvas }}>
        <ActivityIndicator color={palette.accent} />
      </View>
    );
  }

  return <Redirect href={perdoruesi ? '/(tabs)' : '/hyrja'} />;
}
