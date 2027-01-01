import { FlatList, StyleSheet, Text, useWindowDimensions, View } from 'react-native';

import type { Course } from '@/lib/courses';

export function CourseGrid({ courses }: { courses: Course[] }) {
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 3 : width >= 600 ? 2 : 1;
  return (
    <FlatList
      key={columns}
      columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
      numColumns={columns}
      data={courses}
      keyExtractor={(course) => course.id}
      contentContainerStyle={styles.content}
      renderItem={({ item }) => (
        <View testID="card" style={styles.card}>
          <Text style={styles.code}>{item.code}</Text>
          <Text style={styles.title}>{item.title}</Text>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  card: { flex: 1, minHeight: 72, padding: 12, borderRadius: 10, backgroundColor: '#D8F3DC' },
  code: { fontSize: 18, fontWeight: 'bold', color: '#1A4731' },
  title: { fontSize: 16, color: '#1A2E24' },
});
