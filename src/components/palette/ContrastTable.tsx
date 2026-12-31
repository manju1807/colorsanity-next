import { Badge } from '@/components/ui/badge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { capitalize } from '@/utils/capitalize';
import { contrast, formatRatio, type Grade, gradeContrast, ROLES } from '@/utils/palette';

const GRADE_VARIANTS = {
  AAA: 'success',
  AA: 'success',
  Large: 'warning',
  Fail: 'outline',
} as const satisfies Record<Grade, string>;

function ContrastCell({ ink, background }: { ink: string; background: string }) {
  if (ink === background) {
    return (
      <TableCell className="text-muted-foreground">
        <span aria-hidden="true">–</span>
        <span className="sr-only">Same color</span>
      </TableCell>
    );
  }
  const ratio = contrast(ink, background);
  const grade = gradeContrast(ratio);
  return (
    <TableCell>
      <span className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="swatch-edge grid h-7 w-9 place-items-center rounded-sm text-label font-semibold"
          style={{ background, color: ink }}
        >
          Aa
        </span>
        <span className="w-8 text-right tabular-nums">{formatRatio(ratio)}</span>
        <Badge
          variant={GRADE_VARIANTS[grade]}
          className={grade === 'Fail' ? 'text-muted-foreground' : undefined}
        >
          {grade}
        </Badge>
      </span>
    </TableCell>
  );
}

export default function ContrastTable({ colors }: { colors: string[] }) {
  const inks = [
    ...colors.map((color, i) => ({ name: capitalize(ROLES[i]), color })),
    { name: 'White', color: '#ffffff' },
    { name: 'Black', color: '#000000' },
  ];
  const ratios = inks.flatMap((ink) =>
    colors.filter((color) => color !== ink.color).map((color) => contrast(ink.color, color)),
  );
  const passing = ratios.filter((ratio) => ratio >= 4.5).length;

  return (
    <section aria-labelledby="contrast-heading">
      <h2 id="contrast-heading" className="text-heading">
        Contrast
      </h2>
      <p className="mt-1.5 max-w-2xl text-body text-muted-foreground">
        {passing} of {ratios.length} pairs pass WCAG AA for body text. Pairs marked Large suit
        headings only.
      </p>
      <section
        // biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable by keyboard
        tabIndex={0}
        aria-label="Contrast table"
        className="relative mt-5 overflow-x-auto rounded-xl border bg-card shadow-xs"
      >
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead scope="col" className="sticky left-0 bg-card pl-4">
                Text
              </TableHead>
              {ROLES.map((role) => (
                <TableHead key={role} scope="col">
                  On {role}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {inks.map((ink) => (
              <TableRow key={ink.name}>
                <TableHead scope="row" className="sticky left-0 bg-card pl-4 text-foreground">
                  <span className="flex items-center gap-2">
                    <span
                      className="swatch-edge size-3 rounded-full"
                      style={{ background: ink.color }}
                    />
                    {ink.name}
                  </span>
                </TableHead>
                {colors.map((color, i) => (
                  <ContrastCell key={ROLES[i]} ink={ink.color} background={color} />
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </section>
    </section>
  );
}
