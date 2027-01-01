import { Breakpoints } from '@/demos/responsive/breakpoints';
import { FlexFirst } from '@/demos/responsive/flex-first';
import { OpenGrid } from '@/demos/responsive/grid-link';
import { LiveWindow } from '@/demos/responsive/live-window';
import { ResponsiveMistakes } from '@/demos/responsive/mistakes';
import { PixelRatioDemo } from '@/demos/responsive/pixel-ratio';
import { Rotation } from '@/demos/responsive/rotation';
import { SafeAreas } from '@/demos/responsive/safe-areas';
import { TestChecklist } from '@/demos/responsive/test-checklist';
import { TextSize } from '@/demos/responsive/text-size';
import type { Lesson } from './types';

export const responsive: Lesson = {
  id: 'responsive',
  title: 'Responsive design',
  summary: 'One layout for phones, tablets and landscape',
  goal: 'Build layouts that fit any width, turn with the phone, stay clear of the edges and grow with the text.',
  deck: 'Responsive_Design_in_React_Native.pptx',
  steps: [
    {
      title: 'Screens you never tested',
      body: [
        'Phones are about 360 to 430 dp wide. Tablets are much wider. Users rotate, unfold and turn on larger text.',
        'Android 16 ignores a portrait lock on tablets and open foldables, so your layout will be shown in landscape.',
      ],
      task: 'Rotate your phone, or resize the browser window.',
      Demo: LiveWindow,
      file: 'responsive/live-window.tsx',
    },
    {
      title: 'Sizes are not pixels',
      body: [
        'width: 100 means 100 density-independent pixels, or dp. The phone multiplies by its pixel ratio, so the box looks about the same size on every screen.',
        'There is no vw, no vh and no media query. You use flex, percentages and the window size.',
      ],
      task: 'Change the screen. What changes, and what does not?',
      Demo: PixelRatioDemo,
      file: 'responsive/pixel-ratio.tsx',
    },
    {
      title: 'Flex first',
      body: [
        'Flexbox handles most screens before you measure anything. flexWrap makes rows, maxWidth keeps text readable, and aspectRatio keeps the shape of images.',
      ],
      code: `
grid:    { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
card:    { flexBasis: '47%', flexGrow: 1 },
content: { width: '100%', maxWidth: 640, alignSelf: 'center' },
photo:   { width: '100%', aspectRatio: 16 / 9 },`,
      task: 'Look at the fixed layout on each device. Then turn on flex.',
      Demo: FlexFirst,
      file: 'responsive/flex-first.tsx',
    },
    {
      title: 'Breakpoints',
      body: [
        'A breakpoint is a width where the layout changes. useWindowDimensions updates on rotation. Dimensions.get() does not.',
        '600 dp is where Android starts to call a screen large. The other numbers are your choice.',
      ],
      code: `
export function useBreakpoint() {
  const { width, height } = useWindowDimensions();
  return {
    width,
    isLandscape: width > height,
    size: width >= 900 ? 'large' : width >= 600 ? 'medium' : 'small',
  } as const;
}`,
      task: 'Predict the number of columns before you pick a device.',
      Demo: Breakpoints,
      file: 'responsive/breakpoints.tsx',
      note: { title: 'The real one', text: 'Open src/hooks/useBreakpoint.ts.' },
    },
    {
      title: 'A grid that follows the width',
      body: [
        'numColumns turns a FlatList into a grid. FlatList throws an error if numColumns changes, so give it a key that changes too. A new key makes a new list.',
      ],
      code: `
<FlatList
  key={columns}
  numColumns={columns}
  columnWrapperStyle={columns > 1 ? { gap: 12 } : undefined}
  ...
/>`,
      task: 'Open it and rotate. Then delete the key line in the file and rotate again.',
      Demo: OpenGrid,
      file: 'responsive/grid-link.tsx',
    },
    {
      title: 'Safe areas on every side',
      body: [
        'The camera cut-out, the rounded corners and the home indicator cover parts of the screen. In landscape they move to the left and right.',
      ],
      code: `
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const insets = useSafeAreaInsets();
<View style={{ paddingBottom: insets.bottom + 16,
  paddingLeft: insets.left, paddingRight: insets.right }} />`,
      task: 'Find what is covered. Then add the insets. This is a drawing, not your phone.',
      Demo: SafeAreas,
      file: 'responsive/safe-areas.tsx',
    },
    {
      title: 'Let text grow',
      body: [
        'Many people use larger text. Do not turn it off. Use minHeight and padding, so rows grow with the text.',
        'Where space is truly limited, such as a tab label, cap it with maxFontSizeMultiplier.',
      ],
      task: 'Raise the text to 200%. Then change the row style.',
      Demo: TextSize,
      file: 'responsive/text-size.tsx',
    },
    {
      title: 'Allow rotation',
      body: [
        'New Expo projects are locked to portrait. Set orientation to default in app.json to let the app turn. This project already does.',
        'State survives a rotation, as long as no effect resets the form when the width changes.',
      ],
      code: `
{
  "expo": {
    "orientation": "default"
  }
}`,
      task: 'Type something, then rotate the phone.',
      Demo: Rotation,
      file: 'responsive/rotation.tsx',
      note: { title: 'It does not turn?', text: 'Turn off the rotation lock on your phone.' },
    },
    {
      title: 'Test it',
      body: [
        'You do not need many devices. Use your phone, its text size setting and a browser window you can resize. Use the browser only for layout.',
      ],
      task: 'Check your own app. Your ticks are saved on this device.',
      Demo: TestChecklist,
      file: 'responsive/test-checklist.tsx',
    },
    {
      title: 'Common mistakes',
      body: ['Say the fix out loud before you open each one.'],
      Demo: ResponsiveMistakes,
      file: 'responsive/mistakes.tsx',
    },
  ],
  quiz: [
    {
      question: 'A box has width: 100. The pixel ratio is 3. How many physical pixels wide is it?',
      options: ['33', '100', '300', '103'],
      answer: 2,
      why: '100 dp x 3 = 300 physical pixels.',
    },
    {
      question: 'Why not use Dimensions.get() in a component?',
      options: ['It does not update on rotation', 'It is slower', 'It works only on iOS', 'It returns percentages'],
      answer: 0,
      why: 'useWindowDimensions() renders the component again when the window changes.',
    },
    {
      question: 'numColumns changes from 1 to 2 and the app crashes. What is missing?',
      options: ['flexWrap', 'A new key on the FlatList', 'columnWrapperStyle', 'A SafeAreaView'],
      answer: 1,
      why: 'key={columns} makes React create a new list.',
    },
    {
      question: 'Large text is cut off in a row. What do you change?',
      options: ['allowFontScaling={false}', 'A smaller font', 'overflow: hidden', 'height to minHeight, plus padding'],
      answer: 3,
      why: 'The row can then grow, and people keep the text size they need.',
    },
    {
      question: 'What keeps text readable on a tablet?',
      options: ['width: 390', 'A maxWidth with alignSelf: center', 'flex: 2', 'A portrait lock'],
      answer: 1,
      why: 'The column stops growing and stays in the middle.',
    },
  ],
};
