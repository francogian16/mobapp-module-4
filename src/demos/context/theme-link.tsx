import { OpenScreen } from '../shared/open-screen';
import { ThemeDemo } from './theme-demo';

export function ThemeLink() {
  return (
    <>
      <ThemeDemo />
      <OpenScreen label="Open another screen" href="/theme-screen" file="theme-screen.tsx" />
    </>
  );
}
