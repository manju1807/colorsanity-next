import { describe, expect, it } from 'vitest';
import { DEFAULT_SEED } from '../utils/palette';
import {
  type PaletteHistory,
  paletteReducer,
  rebasedOn,
  rebuilt,
  shuffled,
  startHistory,
  withColor,
  withLockToggled,
} from '../utils/paletteHistory';

const start = startHistory(DEFAULT_SEED);
const paint = (hex: string) => withColor(start.present, 0, hex);

describe('paletteReducer', () => {
  it('undoes and redoes a change', () => {
    const changed = paletteReducer(start, { type: 'change', next: paint('#111111') });
    const undone = paletteReducer(changed, { type: 'undo' });
    expect(undone.present).toEqual(start.present);
    expect(paletteReducer(undone, { type: 'redo' }).present).toEqual(changed.present);
  });

  it('counts one drag as one undo step, and the next drag as another', () => {
    const drag = (state: PaletteHistory, hex: string) =>
      paletteReducer(state, { type: 'drag', next: paint(hex) });
    const first = paletteReducer(drag(drag(start, '#111111'), '#222222'), { type: 'drop' });
    expect(first.past).toHaveLength(1);
    expect(drag(first, '#333333').past).toHaveLength(2);
  });

  it('ignores a change that changes nothing, and undo with no history', () => {
    expect(paletteReducer(start, { type: 'change', next: { ...start.present } })).toBe(start);
    expect(paletteReducer(start, { type: 'undo' })).toBe(start);
    expect(paletteReducer(start, { type: 'redo' })).toBe(start);
  });
});

describe('locks', () => {
  it('keeps locked colors when the palette is rebuilt', () => {
    const locked = withLockToggled(start.present, 0);
    const next = rebuilt(locked, '#dc2626', 'Triad');
    expect(next.colors[0]).toBe(start.present.colors[0]);
    expect(next.colors[2]).toBe('#dc2626');
  });

  it('replaces a locked base when another color becomes the base', () => {
    const next = rebasedOn(withLockToggled(start.present, 2), '#dc2626');
    expect(next.colors[2]).toBe('#dc2626');
  });

  it('changes the harmony, not the base, when the base is locked', () => {
    const next = shuffled(withLockToggled(start.present, 2));
    expect(next.colors[2]).toBe(start.present.colors[2]);
    expect(next.harmony).not.toBe(start.present.harmony);
  });
});
