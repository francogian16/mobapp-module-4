import { useContext, useState } from 'react';

import { Code, Options, Result, Toggle } from '@/components/ui';
import { ThemeContext } from '@/context/ThemeContext';

export function HookCheck() {
  const [provided, setProvided] = useState(true);
  const [way, setWay] = useState<'useContext' | 'useTheme'>('useContext');
  const shown = <Reader way={way} />;
  return (
    <>
      <Options label="The screen calls" options={['useContext', 'useTheme']} value={way} onChange={setWay} />
      <Toggle label="ThemeProvider is there" value={provided} onChange={setProvided} />
      {/* undefined is what a reader gets when there is no provider above it. */}
      {provided ? shown : <ThemeContext value={undefined}>{shown}</ThemeContext>}
    </>
  );
}

function Reader({ way }: { way: 'useContext' | 'useTheme' }) {
  const value = useContext(ThemeContext);
  // A real useTheme() throws here. The demo prints the message instead of crashing.
  const message =
    way === 'useTheme'
      ? 'Error: useTheme needs a ThemeProvider'
      : "TypeError: Cannot read property 'theme' of undefined";
  return (
    <>
      <Code>{way === 'useTheme' ? 'const { theme } = useTheme();' : 'const value = useContext(ThemeContext);\nvalue.theme'}</Code>
      <Result ok={!!value}>{value ? `theme is '${value.theme}'` : message}</Result>
    </>
  );
}
