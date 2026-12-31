import { describe, expect, it } from 'vitest';
import solidColors from '../constants/data/solid-colors.json';
import gradientColors from '../constants/data/ui-gradients.json';
import { parsePreviewParams } from '../utils/previewParams';

describe('preview of the shipped collections', () => {
  it('accepts every solid color', () => {
    const rejected = solidColors.filter(
      ({ color }) => !parsePreviewParams(new URLSearchParams({ type: 'solid', color })),
    );
    expect(rejected).toEqual([]);
  });

  it('accepts every gradient', () => {
    const rejected = gradientColors.filter(
      ({ colors }) =>
        !parsePreviewParams(
          new URLSearchParams({ type: 'gradient', colors: JSON.stringify(colors) }),
        ),
    );
    expect(rejected).toEqual([]);
  });
});
