import { Checklist } from '../shared/checklist';

export function TestChecklist() {
  return (
    <Checklist
      id="checklist-responsive"
      items={[
        ['Small phone with the largest text', 'No text is cut off, and you can scroll to every button.'],
        ['Landscape', 'Nothing is under the camera cut-out, and text is not stretched too wide.'],
        ['Tablet, or a wide browser window', 'More columns, or a column with a maximum width.'],
        ['Rotate in the middle of a form', 'What you typed is still there.'],
      ]}
    />
  );
}
