import { FlatList, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Body, Caption, Heading } from '@/components/ui';
import { colors, spacing } from '@/constants/theme';
import { columnsFor, useBreakpoint } from '@/hooks/useBreakpoint';
import { courses } from '@/lib/courses';

export default function Grid() {
  const { width, size } = useBreakpoint();
  const insets = useSafeAreaInsets();
  const columns = columnsFor(size);
  return (
    <FlatList
      key={columns} // FlatList throws an error if numColumns changes without a new key
      numColumns={columns}
      data={courses}
      keyExtractor={(course) => course.id}
      columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
      contentContainerStyle={{
        gap: 12,
        paddingTop: spacing.md,
        paddingBottom: insets.bottom + spacing.md,
        paddingLeft: insets.left + spacing.md,
        paddingRight: insets.right + spacing.md,
      }}
      ListHeaderComponent={
        <Body>
          {Math.round(width)} dp wide, so {columns} {columns === 1 ? 'column' : 'columns'}. Rotate the phone, or resize
          the browser window.
        </Body>
      }
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Heading>{item.code}</Heading>
          <Caption>{item.title}</Caption>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  card: { flex: 1, padding: spacing.md, borderRadius: 10, backgroundColor: colors.mint },
});
