import { Check, Copy } from 'lucide-react';

/** The copy icon, which turns into a check for a moment after a copy. */
export default function CopyIcon({ isCopied }: { isCopied: boolean }) {
  return isCopied ? <Check className="animate-pop text-success" /> : <Copy />;
}
