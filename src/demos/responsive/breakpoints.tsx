import { StyleSheet, Text, View } from 'react-native';

import { colors } from '@/constants/theme';
import { columnsFor, sizeFor } from '@/hooks/useBreakpoint';
import { courses } from '@/lib/courses';
import { DeviceFrame } from '../shared/device-frame';

export function Breakpoints() {
  return (
    <DeviceFrame>
      {(width) => {
        const size = sizeFor(width);
        const columns = columnsFor(size);
        return (
          <View style={styles.screen}>
            <Text style={styles.title}>
              {size}: {columns} {columns === 1 ? 'column' : 'columns'}
            </Text>
            <View style={styles.grid}>
              {courses.slice(0, 6).map((course) => (
                // Padding inside an exact share of the width keeps the columns even.
                <View key={course.id} style={{ width: `${100 / columns}%`, padding: 6 }}>
                  <View style={styles.card}>
                    <Text style={styles.code}>{course.code}</Text>
                    <Text style={styles.text}>{course.title}</Text>
                  </View>
                </View>
              ))}
            </View>
          </View>
        );
      }}
    </DeviceFrame>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 12, gap: 8 },
  title: { fontSize: 24, fontWeight: '700', color: colors.forest, paddingHorizontal: 6 },
  grid: { flexDirection: 'row', flexWrap: 'wrap' },
  card: { padding: 12, borderRadius: 8, backgroundColor: colors.mint },
  code: { fontSize: 20, fontWeight: '700', color: colors.forest },
  text: { fontSize: 16, color: colors.text },
});
