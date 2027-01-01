import { Sorter } from '../shared/sorter';

export function Asking() {
  return (
    <Sorter
      question="Will users say yes?"
      options={['Likely', 'Unlikely']}
      items={[
        { item: 'The app opens for the first time and asks for camera, location and notifications.', answer: 'Unlikely', why: 'The user has no reason yet, and iOS does not ask a second time.' },
        { item: 'The user taps Add photo. One line says why, then the dialog opens.', answer: 'Likely', why: 'They asked for the feature, so the reason is clear.' },
        { item: 'A weather app asks to use location in the background, all the time.', answer: 'Unlikely', why: 'It needs the position once, while the app is open. Ask only for that.' },
        { item: 'The user turns on a daily reminder, and the app asks for notifications.', answer: 'Likely', why: 'The dialog matches what they just did.' },
        { item: 'The user said no, and now every screen is blocked until they say yes.', answer: 'Unlikely', why: 'They will delete the app. Keep it usable and offer Settings.' },
      ]}
    />
  );
}
