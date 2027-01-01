import type { ComponentType } from 'react';
import { notify } from './notify';

const Nothing = () => null;

/** For next/dynamic. A part that fails to load is reported, so it cannot take the page down. */
export const loadOnDemand =
  <Props>(load: () => Promise<{ default: ComponentType<Props> }>) =>
  async (): Promise<{ default: ComponentType<Props> }> => {
    try {
      return await load();
    } catch (error) {
      console.error('Failed to load a part of the page', error);
      notify('error', 'Could not load this part. Reload the page and try again.');
      return { default: Nothing };
    }
  };

/** Starts a download early. A failure is silent here, because the click will report it. */
export const preload = (load: () => Promise<unknown>) => (): void => {
  load().catch(() => undefined);
};
