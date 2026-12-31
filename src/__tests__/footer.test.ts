import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { mainColumns } from '../constants/footer';

const links = mainColumns.flatMap((column) => column.items.map((item) => item.link));

describe('footer links', () => {
  it.each(links.filter((link) => link.startsWith('/')))('%s has a page', (link) => {
    expect(existsSync(join(process.cwd(), 'src/app', link.split('?')[0], 'page.tsx'))).toBe(true);
  });

  it('has no placeholder links', () => {
    expect(links).not.toContain('#');
  });
});
