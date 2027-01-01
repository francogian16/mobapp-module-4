import { Fixes } from '../shared/fixes';

export function ResponsiveMistakes() {
  return (
    <Fixes
      items={[
        ['width: 390', 'That is one phone. Use flex, a percentage or maxWidth.'],
        ['height: 48 on a row with text', 'Use minHeight and padding, so the row can grow.'],
        ['Dimensions.get() inside a component', 'It does not update. Use useWindowDimensions().'],
        ['The app crashes when the phone rotates', 'numColumns changed. Add key={columns} to the FlatList.'],
        ['SafeAreaView comes from react-native', 'That one is deprecated. Import it from react-native-safe-area-context.'],
        ['allowFontScaling={false} "fixes" the layout', 'It takes away large text from people who need it. Cap it with maxFontSizeMultiplier only where space is truly limited.'],
        ['The app is locked to portrait, so landscape is not tested', 'Android 16 ignores the lock on tablets and open foldables.'],
      ]}
    />
  );
}
