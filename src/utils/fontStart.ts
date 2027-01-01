import { FONT_FAMILIES } from '@/constants/fonts';
import { THEME_STORAGE_KEY } from '@/utils/themePreferences';

/** The entrances wait this long for the font at most, so a slow network never holds the page. */
const MAX_WAIT_MS = 800;

/**
 * Runs before the first paint. It applies the visitor's saved font and holds the entrances until
 * that font is ready, so the text never changes shape or size while it moves.
 * It holds only constants from this project, so it is safe to place in the page.
 */
export const FONT_START_SCRIPT = `(() => {
  const root = document.documentElement;
  const fonts = ${JSON.stringify(FONT_FAMILIES)};
  try {
    const saved = JSON.parse(localStorage.getItem('${THEME_STORAGE_KEY}'));
    if (saved?.version >= 2 && saved.fontFamily !== 'inter' && Object.hasOwn(fonts, saved.fontFamily))
      root.style.setProperty('--font-family', fonts[saved.fontFamily]);
  } catch {}
  const show = () => root.removeAttribute('data-font');
  const family = getComputedStyle(root).getPropertyValue('--font-family').split(',')[0];
  root.dataset.font = 'loading';
  document.fonts.load('600 1em ' + family).then(show, show);
  setTimeout(show, ${MAX_WAIT_MS});
})()`;
