/**
 * The drawings behind the pattern page. A tile repeats; a scene fills the whole canvas.
 * Every drawing returns SVG markup in one ink color, which the caller sets on the parent group.
 */
export interface TilePattern {
  kind: 'tile';
  name: string;
  width: number;
  height: number;
  /** "line" is the stroke width in the units of the tile. */
  draw: (line: number) => string;
}

export interface ScenePattern {
  kind: 'scene';
  name: string;
  draw: (canvas: { width: number; height: number; size: number }) => string;
}

export type Pattern = TilePattern | ScenePattern;

const round = (value: number): number => Math.round(value * 10) / 10;
const path = (d: string, extra = ''): string => `<path d="${d}"${extra}/>`;
const range = (length: number): number[] => Array.from({ length }, (_, i) => i);

/** The same numbers every time, so a pattern never changes between the page and the file. */
const seeded = (seed: number) => {
  let state = seed;
  return (): number => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
};

const MOSAIC_SHADES = [0.12, 0.3, 0.55, 1];
const HEX_SIDE = 24;
const HEX_WIDTH = round(HEX_SIDE * Math.sqrt(3));
const HEX_HALF = HEX_WIDTH / 2;
const TRIANGLE_SIDE = 40;
const TRIANGLE_HEIGHT = round(TRIANGLE_SIDE * Math.sqrt(3));

const hexagon = `M${HEX_HALF} 0L${HEX_WIDTH} 12V36L${HEX_HALF} 48L0 36V12ZM${HEX_HALF} 48V72`;

/** A smooth line through a row of points: each point pulls, the line runs through the middles. */
const curveThrough = (points: readonly (readonly [number, number])[]): string => {
  const curves = points.slice(1, -1).map(([x, y], i) => {
    const [nextX, nextY] = points[i + 2];
    return `Q${x} ${y} ${round((x + nextX) / 2)} ${round((y + nextY) / 2)}`;
  });
  return `M${points[0].join(' ')}${curves.join('')}L${points[points.length - 1].join(' ')}`;
};

export const PATTERNS = {
  contours: {
    kind: 'scene',
    name: 'Contours',
    draw: ({ width, height, size }) => {
      const gap = 26 * size;
      const step = 48;
      const lift = (x: number, row: number) =>
        Math.sin(x / (150 * size) + row * 0.22) * 34 * size +
        Math.sin(x / (67 * size) - row * 0.31) * 15 * size +
        Math.sin(x / (390 * size) + row * 0.09) * 58 * size;
      const columns = range(Math.ceil(width / step) + 2).map((i) => i * step);
      return range(Math.ceil(height / gap) + 10)
        .map((row) =>
          path(curveThrough(columns.map((x) => [x, round((row - 5) * gap + lift(x, row))]))),
        )
        .join('');
    },
  },
  grid: {
    kind: 'tile',
    name: 'Grid',
    width: 40,
    height: 40,
    draw: () => path('M0 0H40V40H0Z'),
  },
  dots: {
    kind: 'tile',
    name: 'Dots',
    width: 24,
    height: 24,
    draw: (line) => `<circle cx="12" cy="12" r="${round(line * 1.2)}" class="ink"/>`,
  },
  mosaic: {
    kind: 'scene',
    name: 'Mosaic',
    draw: ({ width, height, size }) => {
      const cell = round(48 * size);
      const random = seeded(18);
      const squares = range(Math.ceil(height / cell)).flatMap((row) =>
        range(Math.ceil(width / cell)).map((column) => ({
          level: Math.floor(random() * 9),
          d: `M${round(column * cell)} ${round(row * cell)}h${cell}v${cell}h-${cell}z`,
        })),
      );
      return MOSAIC_SHADES.map((opacity, level) => {
        const d = squares.filter((square) => square.level === level).map((square) => square.d);
        return path(d.join(''), ` class="ink" fill-opacity="${opacity}"`);
      }).join('');
    },
  },
  ripples: {
    kind: 'scene',
    name: 'Ripples',
    draw: ({ width, height, size }) => {
      const gap = 34 * size;
      const reach = Math.hypot(width / 2, height);
      return range(Math.ceil(reach / gap))
        .map((i) => `<circle cx="${width / 2}" cy="${height}" r="${round((i + 1) * gap)}"/>`)
        .join('');
    },
  },
  beams: {
    kind: 'scene',
    name: 'Beams',
    draw: ({ width, height, size }) => {
      const turn = (5 * size * Math.PI) / 180;
      const reach = Math.hypot(width / 2, height) + 20;
      const count = Math.floor(Math.PI / turn) + 1;
      const start = (Math.PI - (count - 1) * turn) / 2;
      const rays = range(count).map((i) => {
        const angle = start + i * turn;
        const x = round(width / 2 + Math.cos(angle) * reach);
        return `M${width / 2} -20L${x} ${round(Math.sin(angle) * reach)}`;
      });
      return path(rays.join(''));
    },
  },
  horizon: {
    kind: 'scene',
    name: 'Horizon',
    draw: ({ width, height, size }) => {
      const top = round(height * 0.42);
      const gap = 110 * size;
      const count = Math.ceil((width * 3) / gap);
      const rails = range(count * 2 + 1).map((i) => {
        const offset = (i - count) * gap;
        return `M${round(width / 2 + offset * 0.18)} ${top}L${round(width / 2 + offset)} ${height}`;
      });
      const rungs = Math.max(6, Math.round(13 / size));
      const floor = range(rungs).map(
        (i) => `M0 ${round(top + (height - top) * (i / rungs) ** 2.2)}H${width}`,
      );
      return path([...rails, ...floor].join(''));
    },
  },
  maze: {
    kind: 'scene',
    name: 'Maze',
    draw: ({ width, height, size }) => {
      const cell = round(44 * size);
      const half = cell / 2;
      const random = seeded(7);
      const arc = `a${half} ${half} 0 0`;
      // Two quarter circles in every square, turned one way or the other.
      const falling = `${arc} 1 -${half} ${half}m${cell} 0${arc} 0 -${half} ${half}`;
      const rising = `${arc} 0 ${half} ${half}m-${cell} 0${arc} 1 ${half} ${half}`;
      const squares = range(Math.ceil(height / cell)).flatMap((row) =>
        range(Math.ceil(width / cell)).map((column) => {
          const start = `M${round(column * cell + half)} ${round(row * cell)}`;
          return start + (random() < 0.5 ? falling : rising);
        }),
      );
      return path(squares.join(''));
    },
  },
  cubes: {
    kind: 'tile',
    name: 'Cubes',
    width: HEX_WIDTH,
    height: HEX_SIDE * 3,
    draw: () =>
      path(
        `${hexagon}M${HEX_HALF} 48V24L0 12M${HEX_HALF} 24L${HEX_WIDTH} 12M0 0V12M${HEX_WIDTH} 0V12M0 72V60L${HEX_HALF} 48L${HEX_WIDTH} 60V72`,
      ),
  },
  hexagons: {
    kind: 'tile',
    name: 'Hexagons',
    width: HEX_WIDTH,
    height: HEX_SIDE * 3,
    draw: () => path(hexagon),
  },
  triangles: {
    kind: 'tile',
    name: 'Triangles',
    width: TRIANGLE_SIDE,
    height: TRIANGLE_HEIGHT,
    draw: () => {
      const h = TRIANGLE_HEIGHT;
      return path(`M0 0H40M0 ${h}H40M0 ${h / 2}H40M0 0L40 ${h}M40 0L0 ${h}`);
    },
  },
  scales: {
    kind: 'tile',
    name: 'Scales',
    width: 40,
    height: 40,
    draw: () =>
      path(
        'M0 0a20 20 0 0 0 40 0M-20 20a20 20 0 0 0 40 0M20 20a20 20 0 0 0 40 0M10 0a10 10 0 0 0 20 0M-10 20a10 10 0 0 0 20 0M30 20a10 10 0 0 0 20 0',
      ),
  },
  petals: {
    kind: 'tile',
    name: 'Petals',
    width: 40,
    height: 40,
    draw: () =>
      ['20 20', '0 0', '40 0', '0 40', '40 40']
        .map((center) => center.split(' '))
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20"/>`)
        .join(''),
  },
  waves: {
    kind: 'tile',
    name: 'Waves',
    width: 60,
    height: 20,
    draw: () => path('M-30 10Q-15 20 0 10T30 10T60 10T90 10'),
  },
  zigzag: {
    kind: 'tile',
    name: 'Zigzag',
    width: 32,
    height: 20,
    draw: () => path('M-8 14L0 6L8 14L16 6L24 14L32 6L40 14'),
  },
  stripes: {
    kind: 'tile',
    name: 'Stripes',
    width: 16,
    height: 16,
    draw: () => path('M-4 4L4 -4M0 16L16 0M12 20L20 12'),
  },
  plus: {
    kind: 'tile',
    name: 'Plus signs',
    width: 32,
    height: 32,
    draw: () => path('M16 11V21M11 16H21'),
  },
  weave: {
    kind: 'tile',
    name: 'Weave',
    width: 40,
    height: 40,
    draw: () =>
      path(
        'M2 4H18M2 10H18M2 16H18M22 24H38M22 30H38M22 36H38M24 2V18M30 2V18M36 2V18M4 22V38M10 22V38M16 22V38',
      ),
  },
} as const satisfies Record<string, Pattern>;

export type PatternId = keyof typeof PATTERNS;
export const PATTERN_IDS = Object.keys(PATTERNS) as PatternId[];
