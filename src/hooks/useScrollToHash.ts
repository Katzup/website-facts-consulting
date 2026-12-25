import { useEffect } from 'react';

// Links such as /#contact arrive before the sections exist, so the browser can't
// jump to them. Scroll once the page has rendered, and again as images settle,
// unless the visitor has already started scrolling.
export function useScrollToHash() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    let stopped = false;
    const stop = () => {
      stopped = true;
    };
    const jump = () => {
      if (!stopped) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    };

    const events = ['wheel', 'touchstart', 'keydown', 'pointerdown'] as const;
    events.forEach((name) => window.addEventListener(name, stop, { passive: true, once: true }));
    window.addEventListener('load', jump);
    const timers = [0, 300, 900].map((ms) => window.setTimeout(jump, ms));

    return () => {
      events.forEach((name) => window.removeEventListener(name, stop));
      window.removeEventListener('load', jump);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);
}
