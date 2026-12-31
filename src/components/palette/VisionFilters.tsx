export const VISIONS = {
  none: 'Full color vision',
  protanopia: 'Protanopia (no red)',
  deuteranopia: 'Deuteranopia (no green)',
  tritanopia: 'Tritanopia (no blue)',
} as const;

export type Vision = keyof typeof VISIONS;

// Machado, Oliveira and Fernandes (2009), severity 1.0.
const MATRICES: Record<Exclude<Vision, 'none'>, string> = {
  protanopia:
    '0.152286 1.052583 -0.204868 0 0 0.114503 0.786281 0.099216 0 0 -0.003882 -0.048116 1.051998 0 0 0 0 0 1 0',
  deuteranopia:
    '0.367322 0.860646 -0.227968 0 0 0.280085 0.672501 0.047413 0 0 -0.011820 0.042940 0.968881 0 0 0 0 0 1 0',
  tritanopia:
    '1.255528 -0.076749 -0.178779 0 0 -0.078411 0.930809 0.147602 0 0 0.004733 0.691367 0.303900 0 0 0 0 0 1 0',
};

export const visionFilter = (vision: Vision): string | undefined =>
  vision === 'none' ? undefined : `url(#vision-${vision})`;

/** Hidden SVG filters that show colors as people with a color vision deficiency see them. */
export default function VisionFilters() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      {Object.entries(MATRICES).map(([name, values]) => (
        <filter key={name} id={`vision-${name}`} colorInterpolationFilters="linearRGB">
          <feColorMatrix values={values} />
        </filter>
      ))}
    </svg>
  );
}
