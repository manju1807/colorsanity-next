import type { CSSProperties } from 'react';

/** Splits a page title so each word can come into focus after the last. Use inside `intro-words`. */
export default function IntroWords({ text }: { text: string }) {
  return text.split(' ').flatMap((word, i) => [
    i > 0 && ' ',
    // biome-ignore lint/suspicious/noArrayIndexKey: a title may repeat a word, and its order never changes
    <span key={`${word}-${i}`} style={{ '--word': i } as CSSProperties}>
      {word}
    </span>,
  ]);
}
