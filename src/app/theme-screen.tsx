import { Screen } from '@/components/screen';
import { Body, Title } from '@/components/ui';
import { ThemeDemo } from '@/demos/context/theme-demo';

/** No route params and no props: the theme comes from the context. */
export default function ThemeScreen() {
  return (
    <Screen>
      <Title>Same value here</Title>
      <Body>Change the theme, then go back. The lesson screen changed too.</Body>
      <ThemeDemo />
    </Screen>
  );
}
