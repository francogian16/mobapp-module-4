import { useState } from 'react';

import { Field } from '@/components/field';
import { Body } from '@/components/ui';
import { useBreakpoint } from '@/hooks/useBreakpoint';

export function Rotation() {
  const { isLandscape } = useBreakpoint();
  const [draft, setDraft] = useState('');
  return (
    <>
      <Field label="Draft" value={draft} onChangeText={setDraft} placeholder="Type, then rotate" />
      <Body>Now: {isLandscape ? 'landscape' : 'portrait'}</Body>
    </>
  );
}
