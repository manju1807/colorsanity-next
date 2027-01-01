import { downloadText } from './downloadFile';
import { notify } from './notify';

/** Saves SVG markup as a file and reports the result. */
export const saveSvg = (markup: string, name: string): void => {
  const fileName = `${name}.svg`;
  try {
    downloadText(`${markup}\n`, fileName, 'image/svg+xml');
    notify('success', `Saved ${fileName}`);
  } catch (error) {
    console.error('Failed to save the SVG', error);
    notify('error', 'Could not save the file. Please try again.');
  }
};
