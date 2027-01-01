import { StyleSheet, Text, View } from 'react-native';

import { Button } from '@/components/ui';
import { colors } from '@/constants/theme';
import { useTheme } from '@/context/ThemeContext';

export function ThemeDemo() {
  return (
    <>
      <SettingsPanel />
      <HomePanel />
    </>
  );
}

/** Changes the value. */
function SettingsPanel() {
  const { theme, toggleTheme } = useTheme();
  return <Button label={`Theme: ${theme}. Press to change`} onPress={toggleTheme} />;
}

/** Only reads the value. It gets no props from SettingsPanel. */
export function HomePanel() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  return (
    <View style={[styles.panel, dark && styles.panelDark]}>
      <Text style={[styles.text, dark && styles.textDark]}>HomePanel reads: {theme}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: { padding: 20, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: '#FFFFFF' },
  panelDark: { backgroundColor: colors.code },
  text: { fontSize: 16, color: colors.text },
  textDark: { color: colors.codeText },
});
