import { useEffect } from 'react';

let lockCount = 0;
let savedScrollY = 0;
let savedStyles: {
  position: string;
  top: string;
  left: string;
  right: string;
  width: string;
  overflow: string;
} | null = null;

/**
 * Reference-counted scroll lock that works cleanly across iOS Safari,
 * iOS Chrome, Android Chrome, and desktop without shifting or smoothly
 * re-animating scroll position when closed.
 */
export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    if (lockCount === 0) {
      savedScrollY = window.scrollY;
      const { style } = document.body;
      savedStyles = {
        position: style.position,
        top: style.top,
        left: style.left,
        right: style.right,
        width: style.width,
        overflow: style.overflow,
      };
      style.position = 'fixed';
      style.top = `-${savedScrollY}px`;
      style.left = '0';
      style.right = '0';
      style.width = '100%';
      style.overflow = 'hidden';
    }

    lockCount += 1;

    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0 && savedStyles) {
        const { style } = document.body;
        const restoreY = savedScrollY;
        style.position = savedStyles.position;
        style.top = savedStyles.top;
        style.left = savedStyles.left;
        style.right = savedStyles.right;
        style.width = savedStyles.width;
        style.overflow = savedStyles.overflow;
        savedStyles = null;
        window.scrollTo({ top: restoreY, left: 0, behavior: 'instant' });
      }
    };
  }, [active]);
}
