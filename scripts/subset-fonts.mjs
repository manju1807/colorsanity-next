/**
 * Makes the small web fonts in public/fonts/web from the full TrueType files.
 *
 * Each font keeps its Latin characters, its variable axes and the OpenType features in use. The
 * other glyphs are emptied, so glyph numbers stay the same and no other table has to change. The result
 * is written as WOFF2 with Node's own Brotli.
 *
 * Run it again after replacing a source font: node scripts/subset-fonts.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { brotliCompressSync, constants } from 'node:zlib';

const SOURCE = 'public/fonts';
const TARGET = 'public/fonts/web';

// Lato is left out: its license does not allow a changed font to keep the name.
const FONTS = {
  inter: 'Inter/Inter-VariableFont_opsz,wght.ttf',
  manrope: 'Manrope/Manrope-VariableFont_wght.ttf',
  roboto: 'Roboto/Roboto-VariableFont_wdth,wght.ttf',
  'open-sans': 'Open_Sans/OpenSans-VariableFont_wdth,wght.ttf',
  montserrat: 'Montserrat/Montserrat-VariableFont_wght.ttf',
  'poppins-400': 'Poppins/Poppins-Regular.ttf',
  'poppins-500': 'Poppins/Poppins-Medium.ttf',
  'poppins-600': 'Poppins/Poppins-SemiBold.ttf',
};

const RANGES = [
  [0x20, 0x7e],
  [0xa0, 0x17f],
  [0x2c6, 0x2dd],
  [0x2000, 0x206f],
  [0x20a0, 0x20bf],
  [0x2122, 0x2122],
  [0x2190, 0x2193],
  [0x2212, 0x2215],
  [0xfffd, 0xfffd],
];
// The features a browser turns on by itself, and the ones that globals.css and `tabular-nums` use.
const USED_FEATURES = new Set([
  ...['calt', 'ccmp', 'clig', 'liga', 'locl', 'rclt', 'rlig', 'rvrn'],
  ...['cv11', 'ss03', 'tnum'],
]);
const isKept = (code) => RANGES.some(([from, to]) => code >= from && code <= to);

const range = (count, at) => Array.from({ length: count }, (_, i) => at(i));

const readTables = (file) =>
  new Map(
    range(file.readUInt16BE(4), (i) => {
      const entry = 12 + i * 16;
      const start = file.readUInt32BE(entry + 8);
      const length = file.readUInt32BE(entry + 12);
      return [file.toString('latin1', entry, entry + 4), file.subarray(start, start + length)];
    }),
  );

/** Reads the kept characters as [code, glyph] pairs. */
const readCmap = (cmap) => {
  const offsets = range(cmap.readUInt16BE(2), (i) => cmap.readUInt32BE(4 + i * 8 + 4));
  const byFormat = (format) => offsets.find((offset) => cmap.readUInt16BE(offset) === format);
  const at = byFormat(4);
  if (at === undefined) throw new Error('No format 4 character map');
  const segments = cmap.readUInt16BE(at + 6) / 2;
  const pairs = [];
  for (let i = 0; i < segments; i++) {
    const end = cmap.readUInt16BE(at + 14 + i * 2);
    const start = cmap.readUInt16BE(at + 16 + segments * 2 + i * 2);
    const delta = cmap.readUInt16BE(at + 16 + segments * 4 + i * 2);
    const offsetAt = at + 16 + segments * 6 + i * 2;
    const offset = cmap.readUInt16BE(offsetAt);
    for (let code = start; code <= end && code < 0xffff; code++) {
      if (!isKept(code)) continue;
      const raw = offset ? cmap.readUInt16BE(offsetAt + offset + (code - start) * 2) : code;
      const glyph = offset && raw === 0 ? 0 : (raw + delta) & 0xffff;
      if (glyph) pairs.push([code, glyph]);
    }
  }
  return pairs;
};

const writeCmap = (pairs) => {
  const segments = [...pairs.map(([code, glyph]) => [code, (glyph - code) & 0xffff]), [0xffff, 1]];
  // Neighbours with the same distance to their glyph share a segment.
  const merged = [];
  for (const [code, delta] of segments) {
    const last = merged.at(-1);
    if (last && last.end + 1 === code && last.delta === delta) last.end = code;
    else merged.push({ start: code, end: code, delta });
  }
  const count = merged.length;
  const length = 16 + count * 8;
  const table = Buffer.alloc(12 + length);
  const power = 2 ** Math.floor(Math.log2(count));
  [0, 1, 3, 1].forEach((value, i) => {
    table.writeUInt16BE(value, i * 2);
  });
  table.writeUInt32BE(12, 8);
  [4, length, 0, count * 2, power * 2, Math.log2(power), (count - power) * 2].forEach(
    (value, i) => {
      table.writeUInt16BE(value, 12 + i * 2);
    },
  );
  merged.forEach(({ start, end, delta }, i) => {
    table.writeUInt16BE(end, 26 + i * 2);
    table.writeUInt16BE(start, 28 + count * 2 + i * 2);
    table.writeUInt16BE(delta, 28 + count * 4 + i * 2);
  });
  return table;
};

const readCoverage = (table, at) => {
  const count = table.readUInt16BE(at + 2);
  if (table.readUInt16BE(at) === 1) return range(count, (i) => table.readUInt16BE(at + 4 + i * 2));
  return range(count, (i) => at + 4 + i * 6).flatMap((entry) => {
    const start = table.readUInt16BE(entry);
    return range(table.readUInt16BE(entry + 2) - start + 1, (i) => start + i);
  });
};

/** Every glyph substitution in the font, as { from: glyphs that must be present, to: results }. */
const readSubstitutions = (gsub) => {
  const u16 = (at) => gsub.readUInt16BE(at);
  const list = (at) => range(u16(at), (i) => u16(at + 2 + i * 2));
  const rules = [];

  const readSubtable = (type, at) => {
    if (type === 7) return readSubtable(u16(at + 2), at + gsub.readUInt32BE(at + 4));
    // Types 5 and 6 only point to other lookups, which are all read here anyway.
    if (type === 5 || type === 6) return;
    const covered = readCoverage(gsub, at + u16(at + 2));
    if (type === 1 && u16(at) === 1) {
      const delta = u16(at + 4);
      covered.forEach((glyph) => {
        rules.push({ from: [glyph], to: [(glyph + delta) & 0xffff] });
      });
    } else if (type === 1) {
      covered.forEach((glyph, i) => {
        rules.push({ from: [glyph], to: [u16(at + 6 + i * 2)] });
      });
    } else if (type === 2 || type === 3) {
      covered.forEach((glyph, i) => {
        rules.push({ from: [glyph], to: list(at + u16(at + 6 + i * 2)) });
      });
    } else if (type === 4) {
      covered.forEach((glyph, i) => {
        {
          const set = at + u16(at + 6 + i * 2);
          list(set).forEach((offset) => {
            const parts = range(u16(set + offset + 2) - 1, (j) => u16(set + offset + 4 + j * 2));
            rules.push({ from: [glyph, ...parts], to: [u16(set + offset)] });
          });
        }
      });
    } else if (type === 8) {
      const ahead = at + 6 + u16(at + 4) * 2;
      const results = ahead + 2 + u16(ahead) * 2;
      covered.forEach((glyph, i) => {
        rules.push({ from: [glyph], to: [u16(results + 2 + i * 2)] });
      });
    } else {
      throw new Error(`Unknown substitution type ${type}`);
    }
  };

  // Lookups that only unused features ask for would keep glyphs that no page can show.
  const features = u16(6);
  const used = new Set();
  const unused = new Set();
  for (const i of range(u16(features), (n) => n)) {
    const entry = features + 2 + i * 6;
    const isUsed = USED_FEATURES.has(gsub.toString('latin1', entry, entry + 4));
    list(features + u16(entry + 4) + 2).forEach((lookup) => {
      (isUsed ? used : unused).add(lookup);
    });
  }

  const lookups = u16(8);
  for (const [i, lookup] of list(lookups).entries()) {
    if (unused.has(i) && !used.has(i)) continue;
    const at = lookups + lookup;
    list(at + 4).forEach((offset) => {
      readSubtable(u16(at), at + offset);
    });
  }
  return rules;
};

const readGlyphOffsets = (tables, count) => {
  const loca = tables.get('loca');
  const isLong = tables.get('head').readUInt16BE(50) === 1;
  return range(count + 1, (i) =>
    isLong ? loca.readUInt32BE(i * 4) : loca.readUInt16BE(i * 2) * 2,
  );
};

/** The glyphs that a composite glyph, such as "é", is built from. */
const partsOf = (glyph) => {
  if (glyph.length === 0 || glyph.readInt16BE(0) >= 0) return [];
  const parts = [];
  for (let at = 10, more = true; more; ) {
    const flags = glyph.readUInt16BE(at);
    parts.push(glyph.readUInt16BE(at + 2));
    const scale = flags & 0x8 ? 2 : flags & 0x40 ? 4 : flags & 0x80 ? 8 : 0;
    at += 4 + (flags & 0x1 ? 4 : 2) + scale;
    more = (flags & 0x20) !== 0;
  }
  return parts;
};

const findNeeded = (start, glyphs, rules) => {
  const needed = new Set([0, ...start]);
  for (let before = 0; before !== needed.size; ) {
    before = needed.size;
    for (const { from, to } of rules) {
      if (from.every((glyph) => needed.has(glyph)))
        to.forEach((glyph) => {
          needed.add(glyph);
        });
    }
    for (const glyph of needed)
      partsOf(glyphs[glyph]).forEach((part) => {
        needed.add(part);
      });
  }
  return needed;
};

/** Joins blocks and returns them with their start offsets, each on a 4-byte boundary. */
const joinBlocks = (blocks) => {
  const offsets = [0];
  const padded = blocks.flatMap((block) => {
    const padding = Buffer.alloc((4 - (block.length % 4)) % 4);
    offsets.push(offsets.at(-1) + block.length + padding.length);
    return [block, padding];
  });
  return { data: Buffer.concat(padded), offsets };
};

const writeOffsets = (offsets) => {
  const table = Buffer.alloc(offsets.length * 4);
  offsets.forEach((offset, i) => {
    table.writeUInt32BE(offset, i * 4);
  });
  return table;
};

/** Drops the variation data of emptied glyphs. */
const trimGvar = (gvar, needed) => {
  const count = gvar.readUInt16BE(12);
  const isLong = (gvar.readUInt16BE(14) & 1) === 1;
  const sharedAt = gvar.readUInt32BE(8);
  const shared = gvar.subarray(
    sharedAt,
    sharedAt + gvar.readUInt16BE(4) * gvar.readUInt16BE(6) * 2,
  );
  const dataAt = gvar.readUInt32BE(16);
  const offset = (i) =>
    dataAt + (isLong ? gvar.readUInt32BE(20 + i * 4) : gvar.readUInt16BE(20 + i * 2) * 2);
  const { data, offsets } = joinBlocks(
    range(count, (i) =>
      needed.has(i) ? gvar.subarray(offset(i), offset(i + 1)) : Buffer.alloc(0),
    ),
  );
  const header = Buffer.from(gvar.subarray(0, 20));
  const newSharedAt = 20 + offsets.length * 4;
  header.writeUInt16BE(1, 14);
  header.writeUInt32BE(newSharedAt, 8);
  header.writeUInt32BE(newSharedAt + shared.length, 16);
  return Buffer.concat([header, writeOffsets(offsets), shared, data]);
};

const subset = (tables) => {
  const count = tables.get('maxp').readUInt16BE(4);
  const offsets = readGlyphOffsets(tables, count);
  const glyphs = range(count, (i) => tables.get('glyf').subarray(offsets[i], offsets[i + 1]));
  const pairs = readCmap(tables.get('cmap'));
  const rules = tables.has('GSUB') ? readSubstitutions(tables.get('GSUB')) : [];
  const needed = findNeeded(
    pairs.map(([, glyph]) => glyph),
    glyphs,
    rules,
  );
  const glyf = joinBlocks(glyphs.map((glyph, i) => (needed.has(i) ? glyph : Buffer.alloc(0))));

  const head = Buffer.from(tables.get('head'));
  head.writeUInt16BE(head.readUInt16BE(16) | 0x800, 16); // Says that the file was recompressed.
  head.writeUInt16BE(1, 50);
  const post = Buffer.from(tables.get('post').subarray(0, 32)); // Version 3 has no glyph names.
  post.writeUInt32BE(0x30000, 0);

  const result = new Map([
    ...tables,
    ['cmap', writeCmap(pairs)],
    ['glyf', glyf.data],
    ['loca', writeOffsets(glyf.offsets)],
    ['head', head],
    ['post', post],
  ]);
  if (tables.has('gvar')) result.set('gvar', trimGvar(tables.get('gvar'), needed));
  result.delete('DSIG'); // The signature no longer matches.
  return { tables: result, kept: needed.size, count };
};

const writeBase128 = (value) => {
  const bytes = [value & 0x7f];
  for (let rest = value >>> 7; rest > 0; rest >>>= 7) bytes.unshift((rest & 0x7f) | 0x80);
  return Buffer.from(bytes);
};

const writeWoff2 = (tables) => {
  // "loca" sorts after "glyf", but WOFF2 wants it directly after.
  const names = [...tables.keys()].filter((name) => name !== 'loca').sort();
  names.splice(names.indexOf('glyf') + 1, 0, 'loca');
  const directory = names.flatMap((name) => {
    // 63: the name is written out. 3 << 6: the glyph tables are stored as they are.
    const flags = 63 | (name === 'glyf' || name === 'loca' ? 3 << 6 : 0);
    return [
      Buffer.from([flags]),
      Buffer.from(name, 'latin1'),
      writeBase128(tables.get(name).length),
    ];
  });
  const content = Buffer.concat(names.map((name) => tables.get(name)));
  const compressed = brotliCompressSync(content, {
    params: {
      [constants.BROTLI_PARAM_MODE]: constants.BROTLI_MODE_FONT,
      [constants.BROTLI_PARAM_QUALITY]: constants.BROTLI_MAX_QUALITY,
      [constants.BROTLI_PARAM_LGWIN]: constants.BROTLI_MAX_WINDOW_BITS,
      [constants.BROTLI_PARAM_SIZE_HINT]: content.length,
    },
  });
  const plainSize = names.reduce(
    (total, name) => total + Math.ceil(tables.get(name).length / 4) * 4,
    12 + names.length * 16,
  );
  const header = Buffer.alloc(48);
  const { data } = joinBlocks([Buffer.concat([header, ...directory, compressed])]);
  data.write('wOF2', 0, 'latin1');
  data.writeUInt32BE(0x10000, 4);
  data.writeUInt32BE(data.length, 8);
  data.writeUInt16BE(names.length, 12);
  data.writeUInt32BE(plainSize, 16);
  data.writeUInt32BE(compressed.length, 20);
  data.writeUInt16BE(1, 24);
  return data;
};

mkdirSync(TARGET, { recursive: true });
for (const [name, path] of Object.entries(FONTS)) {
  const source = readFileSync(`${SOURCE}/${path}`);
  const { tables, kept, count } = subset(readTables(source));
  const font = writeWoff2(tables);
  writeFileSync(`${TARGET}/${name}.woff2`, font);
  const size = (bytes) => `${Math.round(bytes / 1024)} KB`;
  console.info(`${name}: ${size(source.length)} to ${size(font.length)}, ${kept}/${count} glyphs`);
}
