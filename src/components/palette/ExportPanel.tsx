'use client';

import { Download } from 'lucide-react';
import { useState } from 'react';
import CodeBlock from '@/components/shared/CodeBlock';
import { Button } from '@/components/ui/button';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { downloadText } from '@/utils/downloadFile';
import { notify } from '@/utils/notify';
import { EXPORTS, type ExportFormat } from '@/utils/palette';

const formats = Object.keys(EXPORTS) as ExportFormat[];

export default function ExportPanel({ colors }: { colors: string[] }) {
  const [format, setFormat] = useState<ExportFormat>('CSS');
  const { file, write } = EXPORTS[format];
  const code = write(colors);

  const handleDownload = () => {
    downloadText(`${code}\n`, file);
    notify('success', `Saved ${file}`);
  };

  return (
    <section aria-labelledby="export-heading">
      <h2 id="export-heading" className="text-heading">
        Export
      </h2>
      <p className="mt-1.5 text-body text-muted-foreground">Copy the code, or save it as a file.</p>
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
        <SegmentedControl
          aria-label="Export format"
          value={format}
          onValueChange={(value) => setFormat(value as ExportFormat)}
        >
          {formats.map((name) => (
            <SegmentedControlItem key={name} value={name}>
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
        <Button variant="outline" onClick={handleDownload}>
          <Download className="nudge-down" />
          Download
        </Button>
      </div>
      <CodeBlock code={code} label={file} className="mt-3" />
    </section>
  );
}
