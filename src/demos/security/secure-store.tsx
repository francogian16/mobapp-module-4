import * as SecureStore from 'expo-secure-store';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Field } from '@/components/field';
import { Button, Code, Result } from '@/components/ui';

export function SecureStoreDemo() {
  const [key, setKey] = useState('pin_hint');
  const [value, setValue] = useState('blue');
  const [output, setOutput] = useState('// the result shows here');

  if (Platform.OS === 'web') {
    return <Result ok={false}>expo-secure-store does not work in the browser. Open this step on a phone.</Result>;
  }

  const run = async (code: string, action: () => Promise<unknown>) => {
    try {
      const result = await action();
      setOutput(`${code}\n// ${result === undefined ? 'done' : JSON.stringify(result)}`);
    } catch (error) {
      setOutput(`${code}\n// Error: ${error instanceof Error ? error.message : error}`);
    }
  };

  return (
    <>
      <Field label="Key" value={key} onChangeText={setKey} autoCapitalize="none" autoCorrect={false} />
      <Field label="Value" value={value} onChangeText={setValue} autoCapitalize="none" autoCorrect={false} />
      <View style={styles.row}>
        <Button label="Save" style={styles.fill} onPress={() => run(`await SecureStore.setItemAsync('${key}', '${value}')`, () => SecureStore.setItemAsync(key, value))} />
        <Button label="Read" style={styles.fill} onPress={() => run(`await SecureStore.getItemAsync('${key}')`, () => SecureStore.getItemAsync(key))} />
        <Button label="Delete" style={styles.fill} onPress={() => run(`await SecureStore.deleteItemAsync('${key}')`, () => SecureStore.deleteItemAsync(key))} />
      </View>
      <Code>{output}</Code>
    </>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 }, fill: { flexGrow: 1 } });
