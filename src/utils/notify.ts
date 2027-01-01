import type { ExternalToast } from 'sonner';

type Kind = 'success' | 'error';

let showToaster: (() => void) | null = null;
let markReady: (() => void) | undefined;
const toasterReady = new Promise<void>((resolve) => {
  markReady = resolve;
});

/** Called by the toaster once it listens, because a toast sent earlier would be lost. */
export const markToasterReady = (): void => markReady?.();

/** The layout passes the function that mounts the toaster. Returns the cleanup. */
export const registerToaster = (show: () => void): (() => void) => {
  showToaster = show;
  return () => {
    showToaster = null;
  };
};

/** Shows a toast. The toast library loads with the first one, so it does not slow the page. */
export const notify = async (kind: Kind, title: string, options?: ExternalToast): Promise<void> => {
  try {
    showToaster?.();
    const [{ toast }] = await Promise.all([import('sonner'), toasterReady]);
    toast[kind](title, options);
  } catch (error) {
    console.error('Failed to show a message', error);
  }
};
