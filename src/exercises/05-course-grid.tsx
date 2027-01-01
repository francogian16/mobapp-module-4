/**
 * EXERCISE 5: Responsive course grid (Lesson 5)
 * This grid was made for one phone. Make it fit every screen.
 * Follow the TODOs, save, and rotate your phone or resize the browser.
 * Check your work in the terminal: npm run check -- 05
 */
import { FlatList, StyleSheet, Text, View } from 'react-native';

import type { Course } from '@/lib/courses';

export function CourseGrid({ courses }: { courses: Course[] }) {
  // TODO 1: get the window width from useWindowDimensions().
  // TODO 2: use 1 column below 600, 2 columns from 600, and 3 columns from 900.
  const columns = 1;
  return (
    <FlatList
      // TODO 3: numColumns may not change on the same list. Which prop makes a new list?
      // TODO 4: put a gap of 12 between the cards in a row, only when there are 2 or more columns.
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
  // TODO 5: replace the fixed width with flex: 1.
  // TODO 6: let the card grow with large text: minHeight instead of height.
  card: { width: 358, height: 72, padding: 12, borderRadius: 10, backgroundColor: '#D8F3DC' },
  code: { fontSize: 18, fontWeight: 'bold', color: '#1A4731' },
  title: { fontSize: 16, color: '#1A2E24' },
});
