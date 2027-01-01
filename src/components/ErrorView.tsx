import { StyleSheet, View } from 'react-native';

import { Body, Button } from './ui';

type Props = { message: string; onRetry: () => void };

export function ErrorView({ message, onRetry }: Props) {
  return (
    <View style={styles.box}>
      <Body>Could not load this: {message}</Body>
      <Button label="Try again" onPress={onRetry} />
    </View>
  );
}

const styles = StyleSheet.create({ box: { padding: 24, gap: 16 } });
