import {
  BASE_INDEX,
  buildPalette,
  HARMONIES,
  type Harmony,
  type PaletteSeed,
  randomBase,
} from './palette';

const MAX_HISTORY = 50;

export interface PaletteState extends PaletteSeed {
  locks: boolean[];
}

export interface PaletteHistory {
  past: PaletteState[];
  present: PaletteState;
  future: PaletteState[];
  /** True while a slider or picker is dragged, so one drag is one undo step. */
  isDragging: boolean;
}

export type PaletteAction =
  | { type: 'change'; next: PaletteState }
  | { type: 'drag'; next: PaletteState }
  | { type: 'drop' }
  | { type: 'undo' }
  | { type: 'redo' };

export const startHistory = (seed: PaletteSeed): PaletteHistory => ({
  past: [],
  present: { ...seed, locks: seed.colors.map(() => false) },
  future: [],
  isDragging: false,
});

const isSame = (a: PaletteState, b: PaletteState): boolean =>
  a.harmony === b.harmony &&
  a.colors.join() === b.colors.join() &&
  a.locks.join() === b.locks.join();

const applyChange = (
  state: PaletteHistory,
  next: PaletteState,
  isDrag: boolean,
): PaletteHistory => {
  if (isSame(state.present, next)) return state;
  const isSameStep = isDrag && state.isDragging;
  return {
    past: isSameStep ? state.past : [...state.past, state.present].slice(-MAX_HISTORY),
    present: next,
    future: [],
    isDragging: isDrag,
  };
};

export const paletteReducer = (state: PaletteHistory, action: PaletteAction): PaletteHistory => {
  const { past, present, future } = state;
  switch (action.type) {
    case 'change':
      return applyChange(state, action.next, false);
    case 'drag':
      return applyChange(state, action.next, true);
    case 'drop':
      return state.isDragging ? { ...state, isDragging: false } : state;
    case 'undo': {
      const previous = past.at(-1);
      if (!previous) return state;
      return {
        past: past.slice(0, -1),
        present: previous,
        future: [...future, present],
        isDragging: false,
      };
    }
    case 'redo': {
      const next = future.at(-1);
      if (!next) return state;
      return {
        past: [...past, present],
        present: next,
        future: future.slice(0, -1),
        isDragging: false,
      };
    }
  }
};

export const withColor = (state: PaletteState, index: number, hex: string): PaletteState => ({
  ...state,
  colors: state.colors.map((color, i) => (i === index ? hex : color)),
});

export const withLockToggled = (state: PaletteState, index: number): PaletteState => ({
  ...state,
  locks: state.locks.map((locked, i) => (i === index ? !locked : locked)),
});

/** Rebuilds every unlocked color around a base. */
export const rebuilt = (state: PaletteState, base: string, harmony: Harmony): PaletteState => ({
  ...state,
  harmony,
  colors: buildPalette(base, harmony).map((color, i) => (state.locks[i] ? state.colors[i] : color)),
});

/** Makes a color the new base, also when the old base is locked. */
export const rebasedOn = (state: PaletteState, base: string): PaletteState =>
  withColor(rebuilt(state, base, state.harmony), BASE_INDEX, base);

/** A new random palette. When the base is locked, only the harmony around it can change. */
export const shuffled = (state: PaletteState): PaletteState => {
  if (!state.locks[BASE_INDEX]) return rebuilt(state, randomBase(), state.harmony);
  const others = (Object.keys(HARMONIES) as Harmony[]).filter((name) => name !== state.harmony);
  const harmony = others[Math.floor(Math.random() * others.length)];
  return rebuilt(state, state.colors[BASE_INDEX], harmony);
};
