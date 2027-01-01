import { Fixes } from '../shared/fixes';

export function ContextMistakes() {
  return (
    <Fixes
      items={[
        ['A screen is outside the provider', 'Put the provider in src/app/_layout.tsx, which wraps every route. The error from your custom hook tells you which provider is missing.'],
        ['Every piece of state is in Context', 'Keep state that one screen uses in useState.'],
        ['One giant context for the whole app', 'Split it by topic: Auth, Theme, Cart.'],
        ['items.push(item) does not update the screen', 'React sees the same array. Make a new one: [...items, item].'],
        ['The login is gone after a restart', 'Context is memory. Save the session in secure storage (Lesson 3).'],
        ['Each screen changes the cart its own way', 'Put the rules in a reducer, and dispatch actions from the screens.'],
      ]}
    />
  );
}
