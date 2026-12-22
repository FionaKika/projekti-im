import { Pressable, StyleSheet, Text, View } from 'react-native';

import { useLanguage } from '../context/language';
import { palettes, type ThemeName } from '../design/tokens';
import { useTheme } from '../context/theme';

const choices: { id: ThemeName; sq: string; en: string }[] = [
  { id: 'emerald', sq: 'Smerald', en: 'Emerald' },
  { id: 'dark', sq: 'E errët', en: 'Midnight' },
  { id: 'lavender', sq: 'Vjollcë', en: 'Lavender' },
  { id: 'burgundy', sq: 'Bordo + lejla', en: 'Burgundy + lilac' },
];

export function ThemePicker({ compact = false }: { compact?: boolean }) {
  const { theme, setTheme, palette } = useTheme();
  const { t } = useLanguage();

  return (
    <View>
      <Text style={[styles.title, { color: palette.ink }]}>{t('Pamja', 'Appearance')}</Text>
      <View
        style={[styles.options, { backgroundColor: palette.soft, borderColor: palette.line }, compact && styles.compact]}
        accessibilityRole="radiogroup"
        accessibilityLabel={t('Zgjidh ngjyrat e aplikacionit', 'Choose the app colors')}
      >
        {choices.map((choice) => {
          const selected = theme === choice.id;
          return (
            <Pressable
              key={choice.id}
              onPress={() => setTheme(choice.id)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={t(choice.sq, choice.en)}
              style={[styles.option, selected && { backgroundColor: palette.white, borderColor: palette.line }]}
            >
              <View style={[styles.swatch, { backgroundColor: palettes[choice.id].accent }]} />
              <Text style={[styles.optionText, { color: selected ? palette.ink : palette.muted }]}>
                {t(choice.sq, choice.en)}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontSize: 14, fontWeight: '900', marginTop: 20, marginBottom: 9 },
  options: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, padding: 5, borderWidth: 1, borderRadius: 17 },
  compact: { marginBottom: 21 },
  option: { flexGrow: 1, flexBasis: '45%', minHeight: 42, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 6, paddingHorizontal: 5, borderWidth: 1, borderColor: 'transparent', borderRadius: 12 },
  swatch: { width: 10, height: 10, borderRadius: 5 },
  optionText: { fontSize: 10, fontWeight: '800' },
});
